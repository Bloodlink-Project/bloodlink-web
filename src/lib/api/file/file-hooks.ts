'use client';

import { useState, useEffect } from 'react';

export async function getDownloadUrl(key: string): Promise<string | null> {
    try {
        const res = await fetch("/api/storage/download", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key }),
        });

        if (!res.ok) {
            console.error("Failed to fetch download URL");
            return null;
        }

        const data = await res.json();
        return data.url;
    } catch (err) {
        console.error("Error requesting download URL:", err);
        return null;
    }
}


export function useDownloadUrl(key: string | null) {
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!key) {
            setDownloadUrl(null);
            return;
        }

        const fetchUrl = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const res = await fetch("/api/storage/download", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ key }),
                });

                if (!res.ok) {
                    throw new Error("Failed to get download URL");
                }

                const data = await res.json();
                setDownloadUrl(data.url);
            } catch (err: any) {
                setError(err.message || "Unknown error");
                setDownloadUrl(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUrl();
    }, [key]);

    return { downloadUrl, isLoading, error };
}


export const useFileUpload = () => {
    const [file, setFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [uploadedData, setUploadedData] = useState<{
        key: string, contentType: string, originalFileName: string
    } | null>(null);
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);


    const uploadFile = async (file: File) => {
        setIsLoading(true);
        setError(null);
        setDownloadUrl(null);

        try {
            const presignRes = await fetch('/api/storage/upload', {
                method: 'POST',
                body: JSON.stringify({
                    fileName: file.name,
                    contentType: file.type,
                }),
                headers: { 'Content-Type': 'application/json' },
            });

            if (!presignRes.ok) {
                throw new Error('Failed to get signed URL');
            }

            const {
                url: signedUploadUrl,
                key,
                contentType,
                originalFileName,
            } = await presignRes.json();

            // Step 2: Upload file directly to S3
            const s3UploadRes = await fetch(signedUploadUrl, {
                method: 'PUT',
                headers: {
                    'Content-Type': file.type,
                },
                body: file,
            });

            if (!s3UploadRes.ok) {
                throw new Error('Failed to upload to S3');
            }

            setFile(file);
            setUploadedData({ key, contentType, originalFileName });

            // Get file download url
            const fileUrl = await getDownloadUrl(key);
            setDownloadUrl(fileUrl);
        } catch (err: any) {
            console.error(err);
            setError(err.message || 'Upload failed');
        } finally {
            setIsLoading(false);
        }
    };

    return { file, uploadedUrl: downloadUrl, isLoading, error, uploadFile, uploadedData };
};