// A Tailwind v4 consumer (tokens.css + theme.css + @source on dist), as the README documents.
import './tailwind.css';
import tokens from '@renonreis/triquetra/tokens.json';
import {
  Button,
  type ButtonProps,
  Card,
  Dialog,
  Field,
  Heading,
  type HeadingProps,
  Input,
  Text,
  type TextProps,
} from '@renonreis/triquetra';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

const props: ButtonProps = { variant: 'secondary', size: 'sm' };
const title: HeadingProps = { as: 'h1', size: { initial: '2xl', lg: '4xl' } };
const text: TextProps = { as: 'p', size: 'sm', tone: 'muted' };

function App() {
  return (
    <main>
      <Heading {...title}>Smoke</Heading>
      <Text {...text}>The packed package in an app with its own Tailwind.</Text>
      <Card.Root data-tokens={Object.keys(tokens).length}>
        <Card.Header>
          <Card.Title>Smoke</Card.Title>
        </Card.Header>
        <Card.Body>
          <Field.Root>
            <Field.Label>Name</Field.Label>
            <Field.Input />
          </Field.Root>
          <Input aria-label="Standalone" />
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <Button {...props}>Open</Button>
            </Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Title>Dialog</Dialog.Title>
            </Dialog.Content>
          </Dialog.Root>
        </Card.Body>
      </Card.Root>
    </main>
  );
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
