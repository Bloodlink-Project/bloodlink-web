import { useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { Group, Image, Menu, UnstyledButton } from '@mantine/core';
import classes from './language-picker.module.css';
import { usePathname, useRouter } from '@/i18n/navigations';
import { useLocale } from 'next-intl';

const data = [
  { locale: 'en', label: 'Eng (US)', image: '/assets/flags/gb.svg' },
  { locale: 'am', label: 'አማርኛ', image: '/assets/flags/et.svg' },
];

export function LanguagePicker() {
  const [opened, setOpened] = useState(false);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const selected = data.find((item) => item.locale === locale) || data[0];

  const items = data.map((item) => (
    <Menu.Item
      leftSection={
        <Image src={item.image} width={18} height={18} alt="Language flag" />
      }
      onClick={() => router.replace(pathname, { locale: item.locale })}
      key={item.label}
    >
      {item.label}
    </Menu.Item>
  ));

  return (
    <Menu
      onOpen={() => setOpened(true)}
      onClose={() => setOpened(false)}
      radius="md"
      width="target"
      withinPortal
    >
      <Menu.Target>
        <UnstyledButton
          className={classes.control}
          data-expanded={opened || undefined}
          h={40}
          w="w-fit"
        >
          <Group gap="xs">
            <Image
              src={selected.image}
              width={22}
              height={22}
              alt="Language flag"
            />
            <span className={classes.label}>{selected.label}</span>
          </Group>
          <IconChevronDown size={16} className={classes.icon} stroke={1.5} />
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>{items}</Menu.Dropdown>
    </Menu>
  );
}
