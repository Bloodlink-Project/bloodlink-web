'use client'

import { NotificationData } from '@mantine/notifications';
import { useCallback, useEffect, useState } from 'react';
import { useGetFhirTokenMutation, useLazyGetFhirPatientsQuery, useRegisterFhirMutation } from '../hospital/hospital.api';
import { useAppSelector } from '@/lib/hooks';

export const useEmr = (onConnect: () => void) => {
    const [url, setUrl] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [connected, setConnected] = useState(false);
    const [message, setMessage] = useState<NotificationData>({
        message: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    const [accessToken, setAccessToken] = useState<string | null>(null);

    const user = useAppSelector((state) => state.auth.user);
    const [register] = useRegisterFhirMutation()
    const [getToken] = useGetFhirTokenMutation()
    const [getFhirPatients, { data }] = useLazyGetFhirPatientsQuery()

    const loadSession = () => fetch('/api/openemr/session').then((res) => {
        if (res.ok) {
            res.json().then((session) => {
                console.log('Session:', session);
                setUrl(session.url);
                setAccessToken(session.access_token);
            })
            setConnected(true);
            setMessage({ message: 'Connected! You can now import patients.', color: 'green' });
        }
        else {
            setAccessToken(null);
            setConnected(false);
        }
    }).catch((error) => {
        console.error('Error checking connection:', error);
        setConnected(false);
    }).finally(() => {
        setIsLoading(false);
    });

    useEffect(() => {
        if (!user) return;

        if (user?.hospital?.fhir_url) {
            setUrl(user?.hospital?.fhir_url);
        }

        setIsLoading(true);
        loadSession();

    }, [user]);

    const handleRegister = useCallback(async () => {
        if (!user?.hospital?.id) {
            setMessage({ message: 'Please select a hospital first.' });
            return;
        }

        setIsLoading(true);

        try {
            console.log('Registering EMR with URL:', url);
            const { data, error } = await register({
                emrBaseUrl: url,
                hospitalId: user?.hospital?.id,
            })

            if (data) {
                setMessage({ message: 'Registered successfully. Now approve on OpenEMR dashboard.', color: 'green' });
            } else {
                console.log('Registration error:', error);
                setMessage({ message: `Registration failed: ${error || 'Unknown error'}` });
            }
        } catch (error) {
            console.error('Error during registration:', error);
        } finally {
            setIsLoading(false);
        }
    }, [register, url, user?.hospital?.id]);

    const handleToken = useCallback(async () => {
        if (!user?.hospital?.id) {
            setMessage({ message: 'Please select a hospital first.' });
            return;
        }

        setIsLoading(true)
        try {
            const { data } = await getToken({
                hospitalId: user?.hospital?.id,
                username,
                password,
            });

            if (data) {
                await fetch('/api/openemr/session', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                })

                setConnected(true);
                setAccessToken(data.access_token);
                setMessage({ message: 'Connected! You can now import patients.', color: 'green' });
                onConnect()
            } else {
                setMessage({ message: `Invalid credentials or EMR not registered. Please register first.` });
            }
        } catch (error) {
            console.error('Error during token request:', error);
        } finally {
            setIsLoading(false);
        }
    }, [user?.hospital?.id, getToken, username, password, onConnect]);

    const handleDisconnect = () => {
        try {
            setConnected(false);
            fetch('/api/openemr/disconnect', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
            }).then((res) => {
                if (res.ok) {
                    setMessage({ message: 'Disconnected successfully.', color: 'gray' });
                    setUrl('');
                    setUsername('');
                    setPassword('');
                } else {
                    setMessage({ message: 'Failed to disconnect. Please try again.' });
                }
            })
        } catch (error) {
            console.error('Error during disconnection:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const syncPatients = async () => {
        if (!user?.hospital?.id) {
            setMessage({ message: 'Please select a hospital first.' });
            return;
        }

        let access_token = accessToken;
        if (!access_token) {
            const res = await fetch('/api/openemr/session')
            if (res.ok) {
                const session = await res.json();
                setAccessToken(session.access_token);
                access_token = session.access_token;
            } else {
                setMessage({ message: 'Please connect first.' });
                return;
            }
        }

        if (!access_token) {
            setMessage({ message: 'Please connect first.' });
            return;
        }

        setIsLoading(true);
        setMessage({ message: 'Fetching patients...', color: 'green' });

        try {
            const { error } = await getFhirPatients({
                hospitalId: user?.hospital?.id,
                accessToken: access_token,
            });

            if (error) {
                setMessage({ message: `Failed to fetch patients: ${error || 'Unknown error'}` });
                return;
            }

            setMessage({ message: 'Patients fetched.', color: 'green' });
        } catch (error) {
            console.error('Error fetching patients:', error);
            setMessage({ message: 'Failed to fetch patients.' });
        } finally {
            setIsLoading(false);
        }
    };


    return {
        url,
        setUrl,
        username,
        setUsername,
        password,
        setPassword,
        connected,
        setConnected,
        message,
        setMessage,
        data,
        syncPatients,
        handleDisconnect,
        handleRegister,
        handleToken,
        isLoading
    };
}