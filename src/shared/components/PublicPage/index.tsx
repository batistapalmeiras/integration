// React
import { ReactNode } from 'react';
// Local
import logo from '../../../assets/palmeiras-horizontal-verde.png';
import {
  Body,
  BrandRow,
  PageTitle,
  Progress,
  ProgressSegment,
  Shell,
  StepCount,
  TopBar,
  TopBarInner,
} from './styles';

interface IPublicPageProps {
  title?: string;
  progress?: { current: number; total: number };
  children: ReactNode;
}

export function PublicPage({ title, progress, children }: IPublicPageProps) {
  return (
    <Shell>
      <TopBar>
        <TopBarInner>
          <BrandRow>
            <img src={logo} alt="Palmeiras Igreja Batista" />
            {progress && (
              <StepCount>
                Etapa {progress.current} de {progress.total}
              </StepCount>
            )}
          </BrandRow>
          {progress && (
            <Progress $steps={progress.total} aria-hidden>
              {Array.from({ length: progress.total }, (_, index) => (
                <ProgressSegment key={index} $done={index < progress.current} />
              ))}
            </Progress>
          )}
        </TopBarInner>
      </TopBar>
      <Body>
        {title && <PageTitle>{title}</PageTitle>}
        {children}
      </Body>
    </Shell>
  );
}
