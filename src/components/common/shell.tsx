'use client';

import {
  AppShell,
  Burger,
  Group,
  Flex,
  ScrollArea,
  Avatar,
  Text,
  TextInput,
  //   Tooltip,
  //   UnstyledButton,
  //   Stack,
  //   Pagination,
  Indicator,
  Menu,
  Box,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  ReactNode,
  // useEffect, useState
} from 'react';
import classes from './navbar.module.css';
import { IconSearch, IconBell } from '@tabler/icons-react';
import {
  usePathname,
  // useRouter
} from 'next/navigation';
import { LanguagePicker } from './language-picker/language-picker';
import DashboardButton from './dashboard-button';
import ContactDeveloper from './contact-developer';
// import { useAuth } from '../contexts/auth.context';

export function Shell({
  children,
  menu,
}: {
  children: ReactNode;
  menu: any[];
}) {
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure(false);
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  //   const { user } = useAuth();
  //   const router = useRouter();
  const pathname = usePathname();
  const user = { firstName: 'User' };

  return (
    <AppShell
      header={{ height: '60px' }}
      layout="alt"
      navbar={{
        width: desktopOpened ? 270 : 70,
        breakpoint: 'sm',
        collapsed: { mobile: !mobileOpened },
      }}
      padding="md"
    >
      <AppShell.Header className="backdrop-blur-3xl bg-white/100 border-b-0 pt-3">
        <Box className="sm:hidden">
          <AppShell.Section>
            <div className="flex items-center justify-between h-full flex-wrap px-4">
              <Flex className="items-center justify-start gap-2">
                <div
                  className="w-[32px] h-[32px]"
                  style={{
                    backgroundImage: `url(/Logo.svg)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'contain',
                  }}
                ></div>
                <Flex direction={'column'} gap="0">
                  <Text fw="700">Bloodlink</Text>
                </Flex>
              </Flex>

              <Burger
                opened={mobileOpened}
                onClick={toggleMobile}
                size="sm"
                hiddenFrom="sm"
              />

              <Burger
                opened={desktopOpened}
                onClick={toggleDesktop}
                size="sm"
                visibleFrom="sm"
              />
            </div>
          </AppShell.Section>
        </Box>

        <Box className="hidden sm:block">
          <Group
            align="center"
            justify="space-between"
            className="items-center h-full"
            px="sm"
          >
            <Text size="lg" fw={700}>
              Dashboard
            </Text>

            <Flex align="center" gap="sm">
              <TextInput
                leftSection={<IconSearch width={16} color="#5D5FEF" />}
                placeholder="Search for donors and hospitals"
                className="w-full"
                styles={{
                  input: {
                    border: 'none',
                    backgroundColor: '#F9FAFB',
                  },
                }}
              />

              <LanguagePicker />
            </Flex>

            <Group>
              <Menu shadow="md" width={200}>
                <Menu.Target>
                  <Indicator
                    label={<Text fz="xs">{10}</Text>}
                    processing={true}
                  >
                    <Avatar
                      color="black"
                      variant="default"
                      className="cursor-pointer hover:bg-primary-400"
                    >
                      <IconBell stroke="md" />
                    </Avatar>
                  </Indicator>
                </Menu.Target>

                <Menu.Dropdown>
                  <Menu.Label>Notifications</Menu.Label>
                  {/* {notifications &&
                    notifications?.total > 0 &&
                    notifications?.items?.map((notis) => (
                      <Menu.Item key={notis?.id}>{notis?.content}</Menu.Item>
                    ))}
                  {!notifications ||
                    (notifications?.total == 0 && (
                      <Menu.Item>No notifications</Menu.Item>
                    ))} */}
                  <Menu.Divider />
                  <Menu.Item>
                    {/* <Pagination
                      onChange={setPage}
                      size="sm"
                      total={totalPages ?? 0}
                      value={page}
                      withEdges
                    /> */}
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>

              <Avatar color="black" variant="default">
                {user?.firstName?.charAt(0) ?? 'U'}
              </Avatar>
            </Group>
          </Group>
        </Box>
      </AppShell.Header>
      <AppShell.Navbar>
        {desktopOpened && (
          <AppShell.Section className="outline-red-400 h-[50px]">
            <div className="flex items-center justify-center h-full flex-wrap gap-4 my-2">
              <Flex className="w-3/4 h-full items-center gap-2">
                <div
                  className="w-1/4 h-3/4"
                  style={{
                    backgroundImage: `url(/Logo.svg)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'contain',
                  }}
                />
                <Flex direction={'column'} gap="0">
                  <Text fw="700">Bloodlink</Text>
                </Flex>
              </Flex>
              <Burger
                opened={mobileOpened}
                onClick={toggleMobile}
                size="sm"
                hiddenFrom="sm"
              />
              <Burger
                opened={desktopOpened}
                onClick={toggleDesktop}
                size="sm"
                visibleFrom="sm"
              />
            </div>
          </AppShell.Section>
        )}

        {!desktopOpened && (
          <Flex className="items-center justify-center">
            <Burger
              opened={desktopOpened}
              onClick={toggleDesktop}
              size="sm"
              visibleFrom="sm"
              className="my-4"
            />
          </Flex>
        )}

        <ScrollArea className={`${classes.links}`}>
          <div className="mt-4 min-h-[50vh]">
            {menu.map(
              ({ label, url, activeImage, inactiveImage }, index: number) => (
                <div key={`${label}-${index}`} className="px-4 mb-2">
                  <DashboardButton
                    text={label}
                    active={pathname === url}
                    href={url}
                    activeImage={activeImage}
                    inactiveImage={inactiveImage}
                    sideBarOpen={desktopOpened}
                  />
                </div>
              )
            )}
          </div>

          <div className={desktopOpened ? 'mt-4' : 'mt-4 hidden'}>
            <ContactDeveloper />
          </div>
        </ScrollArea>
      </AppShell.Navbar>
      <AppShell.Main className="w-full bg-neutral-100">
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
