import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { createContext, forwardRef, useContext, type ReactNode } from 'react';
import { alertVariants, type AlertVariants } from './alert.variants.js';
import { Icon } from '../../icons/icons.js';

type AlertTone = NonNullable<AlertVariants['tone']>;
type AlertStyles = ReturnType<typeof alertVariants>;

interface AlertContextValue {
  styles: AlertStyles;
  tone: AlertTone;
}

const AlertContext = createContext<AlertContextValue | null>(null);

function useAlert(part: string): AlertContextValue {
  const value = useContext(AlertContext);
  if (!value) throw new Error(`<Alert.${part}> must be used inside <Alert.Root>.`);
  return value;
}

export interface AlertRootProps extends HTMLArkProps<'div'>, AlertVariants {}

const Root = forwardRef<HTMLDivElement, AlertRootProps>(function AlertRoot(
  { tone = 'informative', emphasis, className, ...props },
  ref,
) {
  const styles = alertVariants({ tone, emphasis });
  return (
    <AlertContext.Provider value={{ styles, tone }}>
      <ark.div
        ref={ref}
        className={styles.root({ className })}
        {...props}
        data-scope="alert"
        data-part="root"
      />
    </AlertContext.Provider>
  );
});

export type AlertIndicatorProps = HTMLArkProps<'span'>;
const Indicator = forwardRef<HTMLSpanElement, AlertIndicatorProps>(function AlertIndicator(
  { className, children, ...props },
  ref,
) {
  const { styles, tone } = useAlert('Indicator');
  return (
    <ark.span
      ref={ref}
      className={styles.indicator({ className })}
      {...props}
      aria-hidden="true"
      data-scope="alert"
      data-part="indicator"
    >
      {children ?? ICONS[tone]}
    </ark.span>
  );
});

export type AlertContentProps = HTMLArkProps<'div'>;
const Content = forwardRef<HTMLDivElement, AlertContentProps>(function AlertContent(
  { className, ...props },
  ref,
) {
  const { styles } = useAlert('Content');
  return (
    <ark.div
      ref={ref}
      className={styles.content({ className })}
      {...props}
      data-scope="alert"
      data-part="content"
    />
  );
});

export type AlertTitleProps = HTMLArkProps<'p'>;
const Title = forwardRef<HTMLParagraphElement, AlertTitleProps>(function AlertTitle(
  { className, ...props },
  ref,
) {
  const { styles } = useAlert('Title');
  return (
    <ark.p
      ref={ref}
      className={styles.title({ className })}
      {...props}
      data-scope="alert"
      data-part="title"
    />
  );
});

export type AlertDescriptionProps = HTMLArkProps<'div'>;
const Description = forwardRef<HTMLDivElement, AlertDescriptionProps>(function AlertDescription(
  { className, ...props },
  ref,
) {
  const { styles } = useAlert('Description');
  return (
    <ark.div
      ref={ref}
      className={styles.description({ className })}
      {...props}
      data-scope="alert"
      data-part="description"
    />
  );
});

export type AlertActionsProps = HTMLArkProps<'div'>;
const Actions = forwardRef<HTMLDivElement, AlertActionsProps>(function AlertActions(
  { className, ...props },
  ref,
) {
  const { styles } = useAlert('Actions');
  return (
    <ark.div
      ref={ref}
      className={styles.actions({ className })}
      {...props}
      data-scope="alert"
      data-part="actions"
    />
  );
});

const infoIcon = <Icon name="information-line" data-icon="info" />;

const ICONS: Record<AlertTone, ReactNode> = {
  informative: infoIcon,
  neutral: infoIcon,
  positive: <Icon name="checkbox-circle-line" data-icon="check" />,
  warning: <Icon name="alert-line" data-icon="warning" />,
  negative: <Icon name="close-circle-line" data-icon="error" />,
  notice: <Icon name="megaphone-line" />,
  highlight: <Icon name="star-line" />,
};

/**
 * A message about a status, inside the page or the section it is about. The title says what
 * happened in words; the tone and the icon only reinforce it.
 *
 * ## When to use
 *
 * - When something affects the whole page or section: a payment failed, a trial is about to end.
 * - To confirm an action when the page has no other sign of it, next to the button that started it.
 *
 * ## When not to use
 *
 * - For the state of one item, in a word or two. Use `Badge`.
 * - For an error in one field. Use `Field`, with `Field.ErrorText`.
 * - When the person must decide before going on. Use `Dialog`.
 * - For a hint about a control. Use `Tooltip`, or `Field.HelperText` when everyone needs it.
 *
 * ## Which tone
 *
 * - `informative` (default): useful context, with nothing wrong, such as a new version.
 * - `neutral`: how things are, with no urgency, such as a project that is archived.
 * - `positive`: something worked, such as a payment received.
 * - `warning`: something will go wrong unless the person acts, such as a trial about to end.
 * - `negative`: something failed or is blocked, such as a declined card.
 * - `notice`: an announcement from the product, such as planned maintenance or new terms.
 * - `highlight`: an invitation, such as a new feature or an upgrade.
 *
 * ## Which emphasis
 *
 * - `soft` (default) fits almost every alert.
 * - `strong` fills it, for the one message to see first, such as an error that blocks the page. Use
 *   one per page.
 *
 * ## When it has an action
 *
 * - Put one `Button`, or two at most, in `Alert.Actions`, after `Alert.Description` and inside
 *   `Alert.Content`. Keep the labels short: on a narrow screen the second button goes to the next
 *   line, but a label never breaks.
 * - The main action goes first.
 * - Use `size="sm"` on both buttons.
 * - With the `soft` emphasis, use `variant="neutral"` for the main action and `variant="ghost"` for
 *   the other one. In a `neutral` alert the main action is `variant="secondary"`: a `neutral` button
 *   has the same background as that alert and looks like plain text.
 * - With the `strong` emphasis, use `variant="neutral"` on both: a `ghost` button is hard to read on
 *   the fill.
 *
 * ## When to pass a role
 *
 * - None when the message is there at first render.
 * - `role="status"` when it appears later, such as after saving. Screen readers announce it when
 *   they finish speaking.
 * - `role="alert"` when it appears later and cannot wait, such as an error that stops the work. It
 *   interrupts.
 */
export const Alert = {
  /**
   * Holds the `tone`, the `emphasis` and, when the message appears after the page loads, the
   * `role`.
   */
  Root,
  /** Decorative (`aria-hidden`). Renders the tone's icon, or your own icon as children. */
  Indicator,
  /** Holds the title, the description and the actions, next to the indicator. */
  Content,
  /**
   * Says what happened. Renders a `p`. Use `asChild` when the page needs a heading at a given
   * level.
   */
  Title,
  /** Says what it means and what to do. Renders a `div`, so it can hold paragraphs or a list. */
  Description,
  /**
   * Holds one or two `Button`s under the description, the main one first. They wrap when they do not
   * fit on one line.
   */
  Actions,
};
