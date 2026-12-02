// React
import { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { useMediaQuery } from 'bp-kit';
import { ArrowLeft } from 'lucide-react';
// Local
import { useIsNavDestination } from '../Layout/navDestination';
import { useModuleBarTitle } from '../Layout/moduleBarTitle';
import { useHasProfileSlot } from '../Layout/profileSlot';
import { ActionRow, Back, Heading, ReserveProfile, Row, StickyBar, Subtitle, Title, Titles, Wrapper } from './styles';
import { useStuck } from './useStuck';

interface Props {
  title: string;
  subtitle?: ReactNode;
  icon?: ReactNode;
  back?: boolean;
  action?: ReactNode;
  actionAlign?: 'center' | 'end';
  compact?: boolean;
  sticky?: boolean;
  stackAction?: boolean;
}

interface HeaderProps extends Omit<Props, 'sticky' | 'stackAction'> {
  compact: boolean;
}

function HeaderContent({ title, subtitle, icon, back, action, actionAlign = 'center', compact }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <Wrapper $compact={compact}>
      {back && (
        <Back type="button" $compact={compact} onClick={() => navigate(-1)} aria-label="Voltar">
          <ArrowLeft size={20} />
        </Back>
      )}
      <Row $actionAlign={actionAlign}>
        <Heading>
          {icon}
          <Titles>
            <Title $compact={compact}>{title}</Title>
            {subtitle && <Subtitle $compact={compact}>{subtitle}</Subtitle>}
          </Titles>
        </Heading>
        {action && <div>{action}</div>}
      </Row>
    </Wrapper>
  );
}

export function PageHeader({ back, sticky = false, stackAction = false, action, actionAlign, compact, ...rest }: Props) {
  const profileSlot = useHasProfileSlot();
  const moduleBarTitle = useModuleBarTitle();
  const isNavDestination = useIsNavDestination();
  const mobile = useMediaQuery('(max-width: 744px)');
  const fixed = sticky && mobile;
  const titledByModuleBar = mobile && moduleBarTitle !== null && !rest.subtitle;
  const actionBelow = profileSlot || titledByModuleBar || (stackAction && mobile);
  const { barRef, stuck, spare } = useStuck(fixed);
  const header = (
    <ReserveProfile $profileSlot={profileSlot}>
      <HeaderContent
        back={back && !isNavDestination}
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
