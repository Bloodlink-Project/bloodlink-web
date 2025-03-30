'use client';
import BloodBankRoleManagement from '@/components/bloodbank/roles/role-management';
import BloodbankStaffManagement from '@/components/bloodbank/staff-management/staff-management';
import { Tabs } from '@mantine/core';

export default function Settings() {
  return (
    <div>
      <Tabs defaultValue="roles">
        <Tabs.List>
          <Tabs.Tab value="roles">Roles and Permissions</Tabs.Tab>
          <Tabs.Tab value="staff">Staff Management</Tabs.Tab>
          <Tabs.Tab value="notification">Notification Settings</Tabs.Tab>
          <Tabs.Tab value="data">Data Management</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="roles" mt="xl">
          <BloodBankRoleManagement />
        </Tabs.Panel>
        <Tabs.Panel value="staff" mt="xl">
          <BloodbankStaffManagement />
        </Tabs.Panel>
        <Tabs.Panel value="notification" mt="xl">
          Notification settings (Coming Soon)
        </Tabs.Panel>
        <Tabs.Panel value="data" mt="xl">
          Data management settings (Coming Soon)
        </Tabs.Panel>
      </Tabs>
    </div>
  );
}
