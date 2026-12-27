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

/**
 * An inline message about a status. The title must say what happened in words; the tone
 * and the icon only reinforce it. A message that is on the page at first render needs no
 * role. Pass `role="status"` when the alert is inserted after the page loads, or
 * `role="alert"` for an urgent error, so screen readers announce it. `emphasis="strong"` fills
 * the alert, for a status that must stand out, such as a blocking error.
 */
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
/** Decorative (`aria-hidden`). Renders the tone's icon, or your own icon as children. */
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
/** Holds the title and the description, next to the indicator. */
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

/** Renders a `p`. Use `asChild` when the page needs a heading at a given level. */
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

/** Renders a `div`, so it can hold paragraphs or a list. */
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

/** Inline status message. Compose with `Alert.Root`, `Alert.Indicator`, `Alert.Content`, … */
export const Alert = { Root, Indicator, Content, Title, Description };
