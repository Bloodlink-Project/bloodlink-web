'use client'

import { NotificationData } from '@mantine/notifications';
import { useCallback, useEffect, useState } from 'react';

export const useEmr = (onConnect: () => void) => {
    const [url, setUrl] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [clientId, setClientId] = useState('');
    const [connected, setConnected] = useState(false);
    const [message, setMessage] = useState<NotificationData>({
        message: '',
    });
    const [data, setData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        fetch('/api/openemr/session').then((res) => {
            if (res.ok) {
                res.json().then((session) => {
                    setUrl(session.emrBaseUrl);
                })
                setConnected(true);
                setMessage({ message: 'Connected! You can now import patients.', color: 'green' });
            }
            else {
                setConnected(false);
            }
        }).catch((error) => {
            console.error('Error checking connection:', error);
            setConnected(false);
        }).finally(() => {
            setIsLoading(false);
        }
        );
    }, []);

    const handleRegister = useCallback(async () => {
        setIsLoading(true);

        try {
            const res = await fetch('/api/openemr/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ emrBaseUrl: url, username, password }),
            });
            const data = await res.json();
            if (res.ok) {
                setClientId(data.client_id);
                setMessage({ message: 'Registered successfully. Now approve on OpenEMR dashboard.', color: 'green' });
            } else {
                setMessage({ message: `Registration failed: ${data.error || 'Unknown error'}` });
            }
        } catch (error) {
            console.error('Error during registration:', error);
        } finally {
            setIsLoading(false);
        }
    }, [url, username, password]);

    const handleToken = useCallback(async () => {
        setIsLoading(true)
        try {
            const res = await fetch('/api/openemr/token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ client_id: clientId, username, password }),
            });
            await res.json();
            if (res.ok) {
                setConnected(true);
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
    }, [clientId, username, password, onConnect]);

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
        setIsLoading(true);
        setMessage({ message: 'Fetching patients...', color: 'green' });
        try {
            const res = await fetch('/api/openemr/patients');

            const data = await res.json();

            if (!res.ok) {
                setMessage({ message: `Failed to fetch patients: ${data.error || 'Unknown error'}` });
                return;
            }
            setData(data);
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
        setData,
        syncPatients,
        handleDisconnect,
        handleRegister,
        handleToken,
        isLoading
    };
}