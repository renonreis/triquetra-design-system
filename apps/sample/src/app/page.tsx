import { Button, Container, Flex, Heading, Link, Text } from '@renonreis/triquetra';
import NextLink from 'next/link';
import { DangerZoneCard } from './danger-zone-card';
import { ModeSwitcher } from './mode-switcher';
import { SignupCard } from './signup-card';

// A Server Component. Triquetra ships as a client module ('use client'), so simple components
// such as Button and Flex render here directly, and Link takes the link of Next.js. Compound
// components (`Card.Root`, `Dialog.Content`…) can't be dotted into from the server, so they live
// in client components.
export default function HomePage() {
  return (
    <Container size="sm" py="12">
      <Flex direction="column" gap="8">
        <Flex as="header" wrap="wrap" align="center" justify="between" gap="4">
          <Flex direction="column" gap="1">
            <Heading as="h1" size="2xl">
              Triquetra Sample
            </Heading>
            <Text as="p" size="sm" tone="muted">
              Next.js App Router consuming{' '}
              <Link href="https://triquetra.renon.dev">@renonreis/triquetra</Link>.
            </Text>
          </Flex>
          <ModeSwitcher />
        </Flex>

        <Flex as="main" direction="column" gap="6">
          <Flex>
            <Button asChild variant="secondary">
              <a href="https://triquetra.renon.dev">Open the Storybook</a>
            </Button>
          </Flex>
          <SignupCard />
          <DangerZoneCard />
        </Flex>

        <Text asChild size="sm">
          <Flex as="footer" justify="end">
            <Link asChild tone="muted" underline="hover">
              <NextLink href="#top">Back to the top</NextLink>
            </Link>
          </Flex>
        </Text>
      </Flex>
    </Container>
  );
}
