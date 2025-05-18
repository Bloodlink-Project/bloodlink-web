'use client'

import { useEffect, useState } from "react";
import { useDownloadUrl } from "../file/file-hooks";
import { Hospital } from "@/lib/schemas/hospital/hospital.schema";

export const useHospitalApplicationDocument = (hospital?: Hospital) => {
    const [key, setKey] = useState<string | null>(null);
    const [fileUrl, setFileUrl] = useState<string | null>(null);
    const { downloadUrl, isLoading } = useDownloadUrl(key);

    useEffect(() => {
        if (hospital?.license_document) {
            try {
                const licenseDocument = JSON.parse(hospital.license_document);
                if (licenseDocument.type === 's3') {
                    setKey(licenseDocument.key);
                } else if (licenseDocument.type === 'url') {
                    setKey(null);
                    setFileUrl(licenseDocument.url);
                }
            } catch (error) {
                console.error('Error parsing license document:', error);
                setKey(null);
                setFileUrl(hospital.license_document);
            }
        }
    }, [hospital]);

    return {
        url: downloadUrl || fileUrl,
        isLoading: isLoading || (!downloadUrl && !fileUrl),
    }
}