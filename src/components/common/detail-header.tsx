'use client';
import { Flex, Text, Title } from '@mantine/core';
import { IconCornerUpLeft } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import React from 'react';

interface DetailHeader {
  title: string;
  subTitle: string;
  showBack?: boolean;
  backUrl?: string;
}

export default function DetailHeader({ config }: { config: DetailHeader }) {
  const router = useRouter();
  return (
    <Flex direction={'column'}>
      <Flex gap={6} className="items-center">
        {(config?.backUrl || config?.showBack) && (
          <IconCornerUpLeft
            size={24}
            className="cursor-pointer"
            onClick={() =>
              config?.backUrl
                ? router.push(`${config?.backUrl}`)
                : router.back()
            }
          />
        )}
        <Title order={2}>{config?.title}</Title>
      </Flex>
      <Flex
        direction={'column'}
        className={`${(config?.backUrl || config?.showBack) && 'ml-8'}`}
      >
        <Text c="dimmed">{config?.subTitle}</Text>
      </Flex>
    </Flex>
  );
}
