// Libs
import { PageHeader as BaseHeader, PageHeaderProps, theme, useMediaQuery } from 'bp-kit';
// Local
import { useIsBackArrowHidden } from '../Layout/backArrow';
import { useModuleBarTitle } from '../Layout/moduleBarTitle';
import { useHasProfileSlot } from '../Layout/profileSlot';
import { ActionRow, ReserveProfile, StickyBar } from './styles';
import { useStuck } from './useStuck';

interface IPageHeaderProps extends PageHeaderProps {
  sticky?: boolean;
  stackAction?: boolean;
}

export function PageHeader({ back, sticky = false, stackAction = false, action, actionAlign, compact, ...rest }: IPageHeaderProps) {
  const profileSlot = useHasProfileSlot();
  const moduleBarTitle = useModuleBarTitle();
  const backArrowHidden = useIsBackArrowHidden();
  const mobile = useMediaQuery(theme.media.mobile);
  const fixed = sticky && mobile;
  const titledByModuleBar = mobile && moduleBarTitle !== null && !rest.subtitle;
  const actionBelow = profileSlot || titledByModuleBar || (stackAction && mobile);
  const { barRef, stuck, spare } = useStuck(fixed);
  const header = (
    <ReserveProfile $profileSlot={profileSlot}>
      <BaseHeader
        back={back && !backArrowHidden}
        compact={compact ?? (fixed && stuck)}
        action={actionBelow ? undefined : action}
        actionAlign={actionAlign}
        {...rest}
      />
    </ReserveProfile>
  );
  const actions = actionBelow && action ? <ActionRow>{action}</ActionRow> : null;

  if (titledByModuleBar) return actions;

  if (!fixed) {
    return (
      <>
        {header}
        {actions}
      </>
    );
  }
  return (
    <>
      <StickyBar ref={barRef} $stuck={stuck} style={{ marginBottom: spare }}>
        {header}
      </StickyBar>
      {actions}
    </>
  );
}
