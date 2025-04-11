"use client"

import { useParams } from 'next/navigation';
import React from 'react'

const Detail = () => {
    const { id } = useParams<{ id: string }>();
    return (
        <div>
        Inventory Detail
        </div>
    )
}

export default Detail
