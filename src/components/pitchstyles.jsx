'use client';

import styled, { css, keyframes } from 'styled-components';

export const theme = {
  colors: {
    primary: '#D8E3FB',
    onPrimary: '#111C2D',
    primaryContainer: '#263143',
    onPrimaryContainer: '#D8E3FB',
    secondary: '#E9C349',
    onSecondary: '#241A00',
    secondaryContainer: '#3C2F00',
    onSecondaryContainer: '#FFE088',
    tertiary: '#7BD0FF',
    onTertiary: '#001E2C',
    tertiaryContainer: '#00354A',
    onTertiaryContainer: '#C4E7FF',
    surface: '#0B1320',
    surfaceDim: '#080E18',
    surfaceBright: '#1B2B3F',
    surfaceContainerLowest: '#0F1828',
    surfaceContainerLow: '#142033',
    surfaceContainer: '#1B2940',
    surfaceContainerHigh: '#24334C',
    surfaceContainerHighest: '#2D3D58',
    onSurface: '#EAF1FF',
    onSurfaceVariant: '#BCC7DE',
    outline: '#8691A7',
    outlineVariant: '#38485D',
    inverseSurface: '#EAF1FF',
    inverseOnSurface: '#111C2D',
  },
  fonts: {
    headline: '"Gilda Display", sans-serif',
    body: '"Inter", sans-serif',
    mono: '"Red Hat Mono", monospace',
  },
  radii: {
    sm: '4px',
    default: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },
  transitions: {
    stateChange: '120ms ease-out',
    slideEnter: '240ms cubic-bezier(0.2, 0, 0, 1)',
    slideExit: '160ms cubic-bezier(0.3, 0, 1, 1)',
  },
};

export const PageShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${theme.colors.surface};
  color: ${theme.colors.onSurface};
  font-family: ${theme.fonts.body};
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;

  ::selection {
    background-color: ${theme.colors.primary};
    color: ${theme.colors.onPrimary};
  }
`;

export const TopBar = styled.header`
  border-bottom: 1px solid ${theme.colors.outlineVariant};
  background-color: ${theme.colors.surface};
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  @media (min-width: 1024px) {
    padding: 16px 32px;
  }
`;

export const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const BrandTitle = styled.span`
  font-family: ${theme.fonts.headline};
  font-size: clamp(22px, 2.2vw, 26px);
  line-height: 32px;
  letter-spacing: -0.25px;
  font-weight: 400;
  color: ${theme.colors.onSurface};
`;

export const BrandDivider = styled.span`
  display: none;
  color: ${theme.colors.outlineVariant};

  @media (min-width: 640px) {
    display: inline-block;
  }
`;

export const BrandSubtitle = styled.span`
  display: none;
  font-family: ${theme.fonts.body};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  color: ${theme.colors.onSurfaceVariant};

  @media (min-width: 640px) {
    display: inline-block;
  }
`;

export const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const SlideCounter = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  color: ${theme.colors.onSurfaceVariant};
  font-variant-numeric: tabular-nums;
  padding: 0 8px;
`;

export const IconGlyph = styled.span`
  font-family: 'Material Symbols Outlined';
  font-weight: normal;
  font-style: normal;
  font-size: ${({ $size }) => $size || '18px'};
  display: inline-block;
  width: 1em;
  height: 1em;
  line-height: 1 !important;
  box-sizing: content-box;
  overflow: hidden;
  white-space: nowrap;
  direction: ltr;
  vertical-align: middle;
  flex-shrink: 0;
  color: ${({ $color }) => $color || 'inherit'};
  margin-top: ${({ $mt }) => $mt || '0'};
`;

export const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border-radius: ${theme.radii.full};
  border: 1px solid ${theme.colors.outlineVariant};
  background-color: ${theme.colors.surface};
  color: ${theme.colors.onSurface};
  padding: ${({ $padY }) => $padY || '4px'} 16px;
  font-family: ${theme.fonts.body};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color ${theme.transitions.stateChange};

  &:hover {
    background-color: ${({ $hoverBg }) => $hoverBg || theme.colors.surfaceContainerLow};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ $lg }) => ($lg ? '8px' : '4px')};
  border-radius: ${theme.radii.full};
  border: none;
  background-color: ${theme.colors.primary};
  color: ${theme.colors.onPrimary};
  padding: ${({ $lg }) => ($lg ? '10px 24px' : '6px 16px')};
  font-family: ${theme.fonts.body};
  font-size: ${({ $lg }) => ($lg ? '14px' : '12px')};
  line-height: ${({ $lg }) => ($lg ? '20px' : '16px')};
  letter-spacing: ${({ $lg }) => ($lg ? '0.1px' : '0.4px')};
  font-weight: 500;
  cursor: pointer;
  transition: background-color ${theme.transitions.stateChange};

  &:hover {
    background-color: ${theme.colors.onSurfaceVariant};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const IconButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: ${theme.radii.full};
  border: ${({ $primary }) => ($primary ? 'none' : `1px solid ${theme.colors.outlineVariant}`)};
  background-color: ${({ $primary }) => ($primary ? theme.colors.primary : theme.colors.surface)};
  color: ${({ $primary }) => ($primary ? theme.colors.onPrimary : theme.colors.onSurface)};
  cursor: pointer;
  transition: background-color ${theme.transitions.stateChange}, opacity ${theme.transitions.stateChange};

  &:hover:not(:disabled) {
    background-color: ${({ $primary }) =>
      $primary ? theme.colors.onSurfaceVariant : theme.colors.surfaceContainerLow};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.4;
    pointer-events: none;
  }
`;

export const Workspace = styled.main`
  flex: 1;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px 16px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: start;
  box-sizing: border-box;

  @media (min-width: 1024px) {
    padding: 24px 32px;
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
`;

export const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;

  @media (min-width: 1024px) {
    grid-column: span 3 / span 3;
  }
`;

export const OutlinePanel = styled.div`
  border-radius: ${theme.radii.lg};
  background-color: ${theme.colors.surfaceContainerLow};
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const OutlineHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const LabelUpper = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.05em;
  font-weight: 500;
  text-transform: uppercase;
  color: ${({ $color }) => $color || theme.colors.onSurfaceVariant};
`;

export const MonoLabel = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  color: ${({ $color }) => $color || theme.colors.onSurfaceVariant};
  text-transform: ${({ $upper }) => ($upper ? 'uppercase' : 'none')};
  font-variant-numeric: tabular-nums;
`;

export const OutlineList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0 0 4px 0;
  display: flex;
  gap: 4px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  @media (min-width: 1024px) {
    flex-direction: column;
    overflow-x: visible;
    padding-bottom: 0;
  }
`;

export const OutlineListItem = styled.li`
  flex-shrink: 0;

  @media (min-width: 1024px) {
    flex-shrink: 1;
  }
`;

export const OutlineButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 14px;
  border-radius: ${theme.radii.md};
  border: none;
  text-align: left;
  cursor: pointer;
  background-color: ${({ $active }) => ($active ? theme.colors.primary : 'transparent')};
  color: ${({ $active }) => ($active ? theme.colors.onPrimary : theme.colors.onSurface)};
  transition: background-color ${theme.transitions.stateChange};

  &:hover {
    background-color: ${({ $active }) =>
      $active ? theme.colors.primary : theme.colors.surfaceContainer};
  }
`;

export const OutlineButtonText = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  white-space: nowrap;

  @media (min-width: 1024px) {
    white-space: normal;
  }
`;

export const OutlineButtonNum = styled.span`
  display: none;
  font-family: ${theme.fonts.mono};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  opacity: 0.75;
  font-variant-numeric: tabular-nums;

  @media (min-width: 1024px) {
    display: inline;
  }
`;

export const ControlsCard = styled.div`
  display: none;
  border-radius: ${theme.radii.lg};
  border: 1px solid ${theme.colors.outlineVariant};
  background-color: ${theme.colors.surface};
  padding: 16px;
  flex-direction: column;
  gap: 4px;

  @media (min-width: 1024px) {
    display: flex;
  }
`;

export const StageColumn = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;

  @media (min-width: 1024px) {
    grid-column: span 9 / span 9;
  }
`;

export const SlideStage = styled.div`
  width: 100%;
  border-radius: ${theme.radii.lg};
  border: 1px solid ${theme.colors.outlineVariant};
  background-color: ${theme.colors.surfaceContainerLowest};
  overflow: hidden;
  min-height: 540px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: opacity ${theme.transitions.slideEnter};
`;

const dawnWash = css`
  background:
    radial-gradient(ellipse 75% 65% at 80% 18%, #1E2E4A 0%, transparent 60%),
    radial-gradient(ellipse 65% 60% at 18% 25%, #162B3D 0%, transparent 58%),
    radial-gradient(ellipse 70% 55% at 55% 88%, #142836 0%, transparent 62%),
    #0F1828;
`;

const closingWash = css`
  background:
    radial-gradient(ellipse 70% 60% at 22% 75%, #142836 0%, transparent 60%),
    radial-gradient(ellipse 75% 65% at 82% 28%, #1E2E4A 0%, transparent 60%),
    #0F1828;
`;

export const SlideArticle = styled.article`
  flex: 1;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ $gap }) => $gap || '24px'};
  background-color: ${theme.colors.surfaceContainerLowest};

  ${({ $variant }) => $variant === 'dawn' && dawnWash}
  ${({ $variant }) => $variant === 'closing' && closingWash}

  @media (min-width: 640px) {
    padding: 32px;
  }

  @media (min-width: 1024px) {
    padding: 48px;
  }
`;

export const SlideHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: ${({ $noBorder }) => ($noBorder ? 'none' : `1px solid ${theme.colors.outlineVariant}`)};
  padding-bottom: ${({ $noBorder }) => ($noBorder ? '0' : '16px')};
`;

export const SlideFooter = styled.div`
  border-top: 1px solid ${theme.colors.outlineVariant};
  padding-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const DisplayHeading = styled.h1`
  margin: 0;
  font-family: ${theme.fonts.headline};
  font-size: clamp(36px, 6vw, 64px);
  line-height: 1.08;
  letter-spacing: -1.2px;
  font-weight: 400;
  color: ${theme.colors.onSurface};
  text-wrap: balance;
`;

export const DisplayMdHeading = styled.h2`
  margin: 0;
  font-family: ${theme.fonts.headline};
  font-size: clamp(28px, 4vw, 44px);
  line-height: 1.1;
  letter-spacing: -0.8px;
  font-weight: 400;
  color: ${theme.colors.onSurface};
  text-wrap: balance;
`;

export const HeadlineLg = styled.h2`
  margin: 0;
  font-family: ${theme.fonts.headline};
  font-size: clamp(24px, 3.2vw, 36px);
  line-height: 1.18;
  letter-spacing: -0.5px;
  font-weight: 400;
  color: ${theme.colors.onSurface};
  text-wrap: balance;
`;

export const HeadlineMd = styled.h2`
  margin: 0;
  font-family: ${theme.fonts.headline};
  font-size: clamp(22px, 2.5vw, 26px);
  line-height: 32px;
  letter-spacing: -0.25px;
  font-weight: 400;
  color: ${theme.colors.onSurface};
`;

export const TitleLgText = styled.p`
  margin: 0;
  font-family: ${theme.fonts.body};
  font-size: clamp(16px, 2vw, 20px);
  line-height: 1.4;
  letter-spacing: -0.2px;
  font-weight: 500;
  color: ${theme.colors.onSurfaceVariant};
  text-wrap: pretty;
  max-width: 42rem;
`;

export const TitleMdText = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 16px;
  line-height: 24px;
  letter-spacing: -0.1px;
  font-weight: 500;
  color: ${({ $color }) => $color || theme.colors.onSurface};
`;

export const BodyLg = styled.p`
  margin: 0;
  font-family: ${theme.fonts.body};
  font-size: 16px;
  line-height: 25px;
  font-weight: 400;
  color: ${theme.colors.onSurfaceVariant};
  text-wrap: pretty;
`;

export const BodyMd = styled.p`
  margin: 0;
  font-family: ${theme.fonts.body};
  font-size: 14px;
  line-height: 22px;
  font-weight: 400;
  color: ${({ $color }) => $color || theme.colors.onSurfaceVariant};
  text-wrap: pretty;
`;

export const LabelMd = styled.span`
  font-family: ${theme.fonts.body};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.4px;
  font-weight: 500;
  color: ${({ $color }) => $color || theme.colors.onSurfaceVariant};
`;

export const MonoMd = styled.span`
  font-family: ${theme.fonts.mono};
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  color: ${({ $color }) => $color || theme.colors.onSurface};
  font-variant-numeric: tabular-nums;
`;

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap || '16px'};
  max-width: ${({ $maxWidth }) => $maxWidth || 'none'};
`;

export const CoverMetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  padding-top: 24px;
  border-top: 1px solid ${theme.colors.outlineVariant};

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const SlideGrid12 = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: ${({ $align }) => $align || 'start'};

  @media (min-width: 1024px) {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 32px;
  }
`;

export const ColSpan = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap || '16px'};
  min-width: 0;

  @media (min-width: 1024px) {
    grid-column: span ${({ $span }) => $span || 6} / span ${({ $span }) => $span || 6};
  }
`;

export const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ $gap }) => $gap || '32px'};
  align-items: start;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const ThreeColGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  align-items: stretch;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const FourColGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  align-items: stretch;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const PartnerCardsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const SurfaceCard = styled.div`
  border-radius: ${theme.radii.lg};
  background-color: ${({ $bg }) => $bg || theme.colors.surfaceContainerLow};
  border: ${({ $bordered }) => ($bordered ? `1px solid ${theme.colors.outlineVariant}` : 'none')};
  padding: ${({ $pad }) => $pad || '24px'};
  display: flex;
  flex-direction: column;
  justify-content: ${({ $justify }) => $justify || 'flex-start'};
  gap: ${({ $gap }) => $gap || '8px'};
  height: ${({ $fullHeight }) => ($fullHeight ? '100%' : 'auto')};
  box-sizing: border-box;
`;

export const DividedList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: ${({ $outerBorders }) =>
    $outerBorders ? `1px solid ${theme.colors.outlineVariant}` : 'none'};
  border-bottom: ${({ $outerBorders }) =>
    $outerBorders ? `1px solid ${theme.colors.outlineVariant}` : 'none'};

  & > li + li {
    border-top: 1px solid ${theme.colors.outlineVariant};
  }
`;

export const DividedListItem = styled.li`
  padding: 10px 0;
  display: flex;
  align-items: ${({ $align }) => $align || 'flex-start'};
  justify-content: ${({ $justify }) => $justify || 'flex-start'};
  gap: ${({ $gap }) => $gap || '12px'};
`;

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  min-width: 340px;

  th,
  td {
    padding: 10px 8px;
  }

  th:first-child,
  td:first-child {
    padding-left: 0;
  }

  th:last-child,
  td:last-child {
    padding-right: 0;
  }

  thead tr {
    border-bottom: 1px solid ${theme.colors.outlineVariant};
  }

  tbody tr + tr {
    border-top: 1px solid ${theme.colors.outlineVariant};
  }

  tfoot tr {
    border-top: 2px solid ${theme.colors.primary};
  }
`;

export const Th = styled.th`
  font-family: ${theme.fonts.body};
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.05em;
  font-weight: 500;
  text-transform: uppercase;
  color: ${theme.colors.onSurfaceVariant};
  text-align: ${({ $align }) => $align || 'left'};
`;

export const Td = styled.td`
  font-family: ${({ $mono }) => ($mono ? theme.fonts.mono : theme.fonts.body)};
  font-size: ${({ $size }) => $size || '14px'};
  line-height: 20px;
  font-weight: ${({ $weight }) => $weight || 400};
  color: ${({ $color }) => $color || theme.colors.onSurface};
  text-align: ${({ $align }) => $align || 'left'};
  font-variant-numeric: tabular-nums;
`;

export const ContactList = styled.div`
  display: flex;
  flex-direction: column;

  & > div + div {
    border-top: 1px solid ${theme.colors.outlineVariant};
  }
`;

export const ContactRow = styled.div`
  padding: 6px 0;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const TakeawayStrip = styled.div`
  border-radius: ${theme.radii.lg};
  background-color: ${theme.colors.surfaceContainerLow};
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const TakeawayActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  background-color: ${theme.colors.surface};
  padding: 24px 16px;
  overflow-y: auto;

  @media (min-width: 1024px) {
    padding: 32px;
  }
`;

export const ModalInner = styled.div`
  max-width: 1152px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const ModalHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid ${theme.colors.outlineVariant};
  padding-bottom: 16px;
`;

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const OverviewCard = styled.div`
  border-radius: ${theme.radii.lg};
  border: ${({ $active }) =>
    $active ? `2px solid ${theme.colors.primary}` : `1px solid ${theme.colors.outlineVariant}`};
  background-color: ${({ $active }) =>
    $active ? theme.colors.surfaceContainerLow : theme.colors.surface};
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
  transition: background-color ${theme.transitions.stateChange};

  &:hover {
    background-color: ${theme.colors.surfaceContainerLow};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const OverviewCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const ContactGlowCard = styled(SurfaceCard)`
  position: relative;
  border-color: rgba(216, 227, 251, 0.42);
  box-shadow:
    0 0 0 1px rgba(123, 208, 255, 0.14),
    0 12px 32px -8px rgba(123, 208, 255, 0.18),
    0 0 28px rgba(216, 227, 255, 0.08);
  transition:
    border-color ${theme.transitions.stateChange},
    box-shadow ${theme.transitions.stateChange};

  &:hover {
    border-color: rgba(216, 227, 251, 0.65);
    box-shadow:
      0 0 0 1px rgba(123, 208, 255, 0.24),
      0 14px 36px -8px rgba(123, 208, 255, 0.26),
      0 0 36px rgba(216, 227, 255, 0.14);
  }
`;

export const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${theme.colors.primary};
  font-family: ${({ $mono }) => ($mono ? theme.fonts.mono : theme.fonts.body)};
  font-size: ${({ $mono }) => ($mono ? '13px' : '14px')};
  line-height: 20px;
  font-weight: 500;
  text-decoration: none;
  word-break: break-word;
  text-align: right;
  border-radius: ${theme.radii.sm};
  transition:
    color ${theme.transitions.stateChange},
    text-shadow ${theme.transitions.stateChange};

  &:hover {
    color: ${theme.colors.tertiary};
    text-decoration: underline;
    text-underline-offset: 3px;
    text-shadow: 0 0 12px rgba(123, 208, 255, 0.45);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.primary};
    outline-offset: 3px;
  }
`;

export const ContactLinkIcon = styled(IconGlyph)`
  font-size: 16px;
  opacity: 0.85;
`;

const kofiShift = keyframes`
  0%, 100% {
    background-position: 0% 50%;
    box-shadow:
      0 0 0 1px rgba(216, 227, 251, 0.35),
      0 8px 24px -4px rgba(123, 208, 255, 0.35),
      0 0 18px rgba(233, 195, 73, 0.16);
  }
  50% {
    background-position: 100% 50%;
    box-shadow:
      0 0 0 1px rgba(233, 195, 73, 0.55),
      0 10px 28px -4px rgba(233, 195, 73, 0.38),
      0 0 24px rgba(123, 208, 255, 0.25);
  }
`;

const kofiPress = keyframes`
  0%, 82%, 100% {
    transform: translateY(0) scale(1);
  }
  88% {
    transform: translateY(2px) scale(0.975);
  }
  94% {
    transform: translateY(-1px) scale(1.012);
  }
`;

export const KofiDonateButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  padding: 12px 18px;
  border-radius: ${theme.radii.full};
  border: 1px solid rgba(216, 227, 251, 0.45);
  background: linear-gradient(
    115deg,
    ${theme.colors.primary} 0%,
    ${theme.colors.tertiary} 50%,
    ${theme.colors.secondary} 100%
  );
  background-size: 220% 220%;
  color: ${theme.colors.onPrimary};
  font-family: ${theme.fonts.body};
  font-size: clamp(13px, 1.5vw, 14px);
  line-height: 20px;
  letter-spacing: 0.1px;
  font-weight: 600;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  animation: ${kofiShift} 4.2s ease-in-out infinite, ${kofiPress} 3.6s ease-in-out infinite;
  transition:
    transform ${theme.transitions.stateChange},
    filter ${theme.transitions.stateChange},
    border-color ${theme.transitions.stateChange};

  &:hover {
    animation-play-state: paused;
    filter: brightness(1.06);
    border-color: ${theme.colors.secondary};
    transform: translateY(-1px);
  }

  &:active {
    animation: none;
    transform: translateY(2px) scale(0.97);
    filter: brightness(0.96);
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.secondary};
    outline-offset: 3px;
  }

  @media (min-width: 640px) {
    width: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ContactCardActions = styled.div`
  padding-top: 4px;
  width: 100%;
  display: flex;
  flex-direction: column;
`;