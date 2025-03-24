import { Text, Title } from '@mantine/core';

import classes from './pending-approval.module.css';

export function PendingApprovalBanner() {
  return (
    <div className={classes.wrapper}>
      <div className={classes.body}>
        <Title className={classes.title}>Waiting for approval</Title>
        <Text fw={500} fz="lg" mb={5}>
          Your application is under review!
        </Text>
      </div>
    </div>
  );
}
