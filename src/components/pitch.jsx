'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  theme,
  PageShell,
  TopBar,
  BrandGroup,
  BrandTitle,
  BrandDivider,
  BrandSubtitle,
  HeaderControls,
  SlideCounter,
  IconGlyph,
  SecondaryButton,
  PrimaryButton,
  IconButtonGroup,
  IconButton,
  Workspace,
  Sidebar,
  OutlinePanel,
  OutlineHeader,
  LabelUpper,
  MonoLabel,
  OutlineList,
  OutlineListItem,
  OutlineButton,
  OutlineButtonText,
  OutlineButtonNum,
  ControlsCard,
  StageColumn,
  SlideStage,
  SlideArticle,
  SlideHeader,
  SlideFooter,
  DisplayHeading,
  DisplayMdHeading,
  HeadlineLg,
  HeadlineMd,
  TitleLgText,
  TitleMdText,
  BodyLg,
  BodyMd,
  LabelMd,
  MonoMd,
  Stack,
  CoverMetaGrid,
  SlideGrid12,
  ColSpan,
  TwoColGrid,
  ThreeColGrid,
  FourColGrid,
  PartnerCardsGrid,
  SurfaceCard,
  DividedList,
  DividedListItem,
  TableWrapper,
  StyledTable,
  Th,
  Td,
  ContactList,
  ContactRow,
  ContactGlowCard,
  ContactLink,
  ContactLinkIcon,
  TakeawayStrip,
  TakeawayActions,
  ModalOverlay,
  ModalInner,
  ModalHeader,
  OverviewGrid,
  OverviewCard,
  OverviewCardHeader,
  KofiDonateButton,
  ContactCardActions
  
} from './pitchstyles';

const SLIDES_META = [
  {
    num: '01',
    title: 'Cover & Brief',
    summary: 'Flowtru overview, solo founder Enesi Adams, and US$10,000 flexible non-debt MVP request.',
    takeaway:
      'Flowtru seeks US$10,000 in flexible non-debt support to build an accessible AI productivity MVP.',
  },
  {
    num: '02',
    title: 'Executive Summary',
    summary: 'Accessible AI tools and central assistant built by solo developer Enesi Adams.',
    takeaway:
      'Product direction and target audience are set; initial support bridges the gap from concept to functional MVP.',
  },
  {
    num: '03',
    title: 'The Problem',
    summary: 'Five everyday digital friction points for microbusinesses, individuals, and learners.',
    takeaway:
      'Non-technical users lose hours to fragmented apps, manual admin, and delayed customer replies.',
  },
  {
    num: '04',
    title: 'Proposed Solution',
    summary: '30–40 progressive AI tools, Central AI Assistant, and workflow automation.',
    takeaway:
      'Ordinary-language guidance removes the technical barrier between users and practical AI tools.',
  },
  {
    num: '05',
    title: 'Initial Market Focus',
    summary: 'Microbusinesses & SMEs first, anchored by customer enquiry assistance.',
    takeaway:
      'Starting with small business customer communication proves clear daily value before expanding.',
  },
  {
    num: '06',
    title: 'Development Approach',
    summary: 'Four progressive phases built on a reusable platform foundation.',
    takeaway:
      'Building a shared core first avoids treating every new AI tool as a separate application.',
  },
  {
    num: '07',
    title: 'Business Model',
    summary: 'Pay-per-use pricing paired with a cost-controlled limited free tier.',
    takeaway:
      'Usage-based pricing lowers adoption friction while strict caps protect AI compute sustainability.',
  },
  {
    num: '08',
    title: 'Funding & Use of Funds',
    summary: 'US$10,000 preliminary allocation across six development areas.',
    takeaway:
      'Over half of the US$10,000 budget goes directly to core platform build and initial AI tool integrations.',
  },
  {
    num: '09',
    title: 'Expected Outcomes',
    summary: 'Six concrete MVP deliverables and controlled pilot readiness.',
    takeaway:
      'Initial support delivers a testable early platform, core tools, and a validated post-MVP roadmap.',
  },
  {
    num: '10',
    title: 'Founder & Execution Structure',
    summary: 'Conceived, designed, and built independently by solo developer Enesi Adams.',
    takeaway:
      'A lean, founder-led approach ensures direct accountability, fast execution, and low overhead while moving from concept to MVP.',
  },
  {
    num: '11',
    title: 'Why Support & Ways to Contribute',
    summary: 'Impact rationale and four flexible non-debt support pathways.',
    takeaway:
      'Supporters and grant providers can back Flowtru through flexible non-debt funding, milestone sponsorship, infrastructure credits, or pilot access.',
  },
  {
    num: '12',
    title: 'Closing & Contact',
    summary: 'Summary call to action and founder contact card for Enesi Adams.',
    takeaway:
      'Preliminary designs, a development roadmap, and a detailed budget breakdown are ready for funding and grant discussions.',
  },
];


export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);

  const totalSlides = SLIDES_META.length;
  const currentMeta = SLIDES_META[currentSlide];

  const goToSlide = useCallback(
    (index) => {
      if (index < 0 || index >= totalSlides) return;
      setCurrentSlide(index);
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) setCurrentSlide((prev) => prev + 1);
  }, [currentSlide, totalSlides]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) setCurrentSlide((prev) => prev - 1);
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (overviewOpen) {
        if (e.key === 'Escape') setOverviewOpen(false);
        return;
      }
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'g' || e.key === 'G') setOverviewOpen(true);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [overviewOpen, nextSlide, prevSlide]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return (
          <SlideArticle $variant="dawn" $gap="32px">
            <SlideHeader $noBorder>
              <MonoLabel $upper>Concept / Pre-development Brief</MonoLabel>
              <MonoLabel>2026</MonoLabel>
            </SlideHeader>

            <Stack $maxWidth="48rem" $gap="16px">
              <DisplayHeading>Flowtru</DisplayHeading>
              <TitleLgText>
                An AI-powered productivity and workflow platform designed to make everyday digital tasks easier for individuals and businesses.
              </TitleLgText>
              <div style={{ paddingTop: '8px' }}>
                <PrimaryButton type="button" $lg onClick={() => goToSlide(1)}>
                  <span>Begin walkthrough</span>
                  <IconGlyph $size="18px" aria-hidden="true">arrow_forward</IconGlyph>
                </PrimaryButton>
              </div>
            </Stack>

            <CoverMetaGrid>
              <Stack $gap="4px">
                <LabelUpper>Funding Request</LabelUpper>
                <MonoMd>US$10,000</MonoMd>
              </Stack>
              <Stack $gap="4px">
                <LabelUpper>Stage</LabelUpper>
                <BodyMd $color={theme.colors.onSurface}>Concept / Pre-development</BodyMd>
              </Stack>
              <Stack $gap="4px">
                <LabelUpper>Project FOUNDER &amp; developer</LabelUpper>
                <BodyMd $color={theme.colors.onSurface}>Enesi Adams </BodyMd>
              </Stack>
              <Stack $gap="4px">
                <LabelUpper>Support Type</LabelUpper>
                <BodyMd $color={theme.colors.onSurface}>Flexible non-debt</BodyMd>
              </Stack>
            </CoverMetaGrid>
          </SlideArticle>
        );

      case 1:
        return (
          <SlideArticle $gap="32px">
            <SlideHeader>
              <MonoLabel $upper>01 · Executive Summary</MonoLabel>
              <MonoLabel>Overview</MonoLabel>
            </SlideHeader>

            <SlideGrid12>
              <ColSpan $span={7}>
                <HeadlineLg>Practical AI and workflow automation for everyday operators</HeadlineLg>
                <BodyLg>
                  Flowtru is an early-stage technology product initiative being built by Enesi Adams , an independent solo developer. It brings independent AI tools and a central assistant into one accessible environment for people without advanced technical skills.
                </BodyLg>
                <BodyMd>
                  Initially designed for microbusinesses and small business operators, the platform also supports individuals, entrepreneurs, and students managing routine digital work.
                </BodyMd>
              </ColSpan>

              <ColSpan $span={5}>
                <SurfaceCard>
                  <LabelUpper>Current Status</LabelUpper>
                  <BodyMd $color={theme.colors.onSurface}>
                    Product direction, intended users, and preliminary concepts are established; a functional MVP and market validation are outstanding.
                  </BodyMd>
                </SurfaceCard>
                <SurfaceCard $bg="transparent" $bordered>
                  <LabelUpper>Funding Objective</LabelUpper>
                  <HeadlineMd style={{ fontVariantNumeric: 'tabular-nums' }}>US$10,000 MVP Support</HeadlineMd>
                  <BodyMd>
                    Open to grants, development sponsorships, philanthropic backing, or flexible non-debt funding.
                  </BodyMd>
                </SurfaceCard>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 02</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 2:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>02 · The Problem</MonoLabel>
              <MonoLabel>Daily Friction</MonoLabel>
            </SlideHeader>

            <SlideGrid12>
              <ColSpan $span={5}>
                <HeadlineLg>AI tools exist, but accessing them remains fragmented</HeadlineLg>
                <BodyLg>
                  Individuals and small businesses lose valuable hours switching between disconnected apps, handling manual admin, and navigating technical workflows they were never trained to configure.
                </BodyLg>
              </ColSpan>

              <ColSpan $span={7}>
                <DividedList>
                  <DividedListItem $gap="16px">
                    <IconGlyph $size="20px" $color={theme.colors.secondary} $mt="2px" aria-hidden="true">chat_bubble</IconGlyph>
                    <Stack $gap="4px">
                      <TitleMdText>Delayed customer responses</TitleMdText>
                      <BodyMd>Microbusiness owners struggle to reply promptly to customer enquiries while running daily operations.</BodyMd>
                    </Stack>
                  </DividedListItem>
                  <DividedListItem $gap="16px">
                    <IconGlyph $size="20px" $color={theme.colors.secondary} $mt="2px" aria-hidden="true">table_rows</IconGlyph>
                    <Stack $gap="4px">
                      <TitleMdText>Manual administrative overhead</TitleMdText>
                      <BodyMd>Small operators manage documents, records, and spreadsheets manually without integrated help.</BodyMd>
                    </Stack>
                  </DividedListItem>
                  <DividedListItem $gap="16px">
                    <IconGlyph $size="20px" $color={theme.colors.secondary} $mt="2px" aria-hidden="true">tab_unselected</IconGlyph>
                    <Stack $gap="4px">
                      <TitleMdText>Multi-application switching</TitleMdText>
                      <BodyMd>Straightforward tasks often require juggling several separate tools and subscriptions.</BodyMd>
                    </Stack>
                  </DividedListItem>
                  <DividedListItem $gap="16px">
                    <IconGlyph $size="20px" $color={theme.colors.secondary} $mt="2px" aria-hidden="true">school</IconGlyph>
                    <Stack $gap="4px">
                      <TitleMdText>Unstructured study &amp; task prep</TitleMdText>
                      <BodyMd>Students and independent learners lack simple assistance to organise information and study materials.</BodyMd>
                    </Stack>
                  </DividedListItem>
                  <DividedListItem $gap="16px">
                    <IconGlyph $size="20px" $color={theme.colors.secondary} $mt="2px" aria-hidden="true">account_tree</IconGlyph>
                    <Stack $gap="4px">
                      <TitleMdText>High technical barrier to automation</TitleMdText>
                      <BodyMd>Existing automation platforms are complex to understand and configure for non-technical users.</BodyMd>
                    </Stack>
                  </DividedListItem>
                </DividedList>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 03</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 3:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>03 · Proposed Solution</MonoLabel>
              <MonoLabel>Platform Architecture</MonoLabel>
            </SlideHeader>

            <Stack $gap="24px">
              <Stack $maxWidth="48rem" $gap="8px">
                <HeadlineLg>Three central components in one accessible environment</HeadlineLg>
                <BodyMd>
                  Flowtru combines standalone AI tools, natural-language guidance, and progressive workflow automation.
                </BodyMd>
              </Stack>

              <ThreeColGrid>
                <SurfaceCard $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel $color={theme.colors.tertiary} $upper>Component A</MonoLabel>
                    <HeadlineMd as="h3">Individual AI tools</HeadlineMd>
                    <BodyMd>
                      30–40 planned tools introduced progressively across business administration, customer communication, documents, spreadsheets, productivity, and study support.
                    </BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.onSurface}>Independent task execution</LabelMd>
                </SurfaceCard>

                <SurfaceCard $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel $color={theme.colors.tertiary} $upper>Component B</MonoLabel>
                    <HeadlineMd as="h3">Central AI assistant</HeadlineMd>
                    <BodyMd>
                      Users describe what they want in ordinary language. The assistant interprets intent and selects the right tool or sequence of actions.
                    </BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.onSurface}>Zero technical jargon required</LabelMd>
                </SurfaceCard>

                <SurfaceCard $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel $color={theme.colors.tertiary} $upper>Component C</MonoLabel>
                    <HeadlineMd as="h3">Workflow automation</HeadlineMd>
                    <BodyMd>
                      Longer-term capability to connect tools—such as enquiry handling, data logging, and follow-up—into simple automated processes.
                    </BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.onSurface}>Accessible multi-step flows</LabelMd>
                </SurfaceCard>
              </ThreeColGrid>
            </Stack>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 04</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 4:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>04 · Initial Market Focus</MonoLabel>
              <MonoLabel>Target Users</MonoLabel>
            </SlideHeader>

            <SlideGrid12>
              <ColSpan $span={6}>
                <HeadlineLg>Starting with microbusinesses and small business operators</HeadlineLg>
                <BodyLg>
                  Small operators run with lean staff and tight budgets, making practical productivity tools immediately valuable.
                </BodyLg>
                <SurfaceCard $bg={theme.colors.tertiaryContainer} $gap="4px">
                  <LabelUpper $color={theme.colors.onTertiaryContainer}>Proposed Anchor Use Case</LabelUpper>
                  <BodyMd $color={theme.colors.onTertiaryContainer}>
                    Customer communication assistance for small business owners who cannot respond immediately to incoming enquiries—demonstrating clear daily value as a foundation for broader tools.
                  </BodyMd>
                </SurfaceCard>
              </ColSpan>

              <ColSpan $span={6}>
                <LabelUpper>Additional Intended User Groups</LabelUpper>
                <DividedList $outerBorders>
                  <DividedListItem $align="center">
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} aria-hidden="true">storefront</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Entrepreneurs and independent business owners</BodyMd>
                  </DividedListItem>
                  <DividedListItem $align="center">
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} aria-hidden="true">person</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Individuals managing routine digital tasks</BodyMd>
                  </DividedListItem>
                  <DividedListItem $align="center">
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} aria-hidden="true">menu_book</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Students and independent learners</BodyMd>
                  </DividedListItem>
                  <DividedListItem $align="center">
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} aria-hidden="true">groups</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Small organisations seeking accessible support</BodyMd>
                  </DividedListItem>
                </DividedList>
                <BodyMd>
                  Note: These represent intended target groups rather than claimed existing customers. User research and pilot testing will validate demand.
                </BodyMd>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 05</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 5:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>05 · Product Development Approach</MonoLabel>
              <MonoLabel>4-Phase Roadmap</MonoLabel>
            </SlideHeader>

            <Stack $gap="24px">
              <Stack $maxWidth="48rem" $gap="8px">
                <HeadlineLg>Progressive delivery built on a reusable platform core</HeadlineLg>
                <BodyMd>
                  Rather than treating every tool as an isolated app, Flowtru builds shared infrastructure first and layers tools incrementally.
                </BodyMd>
              </Stack>

              <FourColGrid>
                <SurfaceCard $bg={theme.colors.surface} $bordered $pad="16px" $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel>Phase 1</MonoLabel>
                    <TitleMdText>Core platform</TitleMdText>
                    <BodyMd>Establish user access, the tools environment, central assistant, and base architecture.</BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.tertiary}>Foundation</LabelMd>
                </SurfaceCard>

                <SurfaceCard $bg={theme.colors.surface} $bordered $pad="16px" $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel>Phase 2</MonoLabel>
                    <TitleMdText>Initial tools</TitleMdText>
                    <BodyMd>Develop and integrate a prioritised selection of tools, starting with business use cases.</BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.tertiary}>Practical Utility</LabelMd>
                </SurfaceCard>

                <SurfaceCard $bg={theme.colors.surface} $bordered $pad="16px" $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel>Phase 3</MonoLabel>
                    <TitleMdText>Workflow engine</TitleMdText>
                    <BodyMd>Introduce the ability to connect compatible tools and execute multi-step tasks.</BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.tertiary}>Automation</LabelMd>
                </SurfaceCard>

                <SurfaceCard $bg={theme.colors.surface} $bordered $pad="16px" $justify="space-between" $gap="16px" $fullHeight>
                  <Stack $gap="8px">
                    <MonoLabel>Phase 4</MonoLabel>
                    <TitleMdText>Testing &amp; early access</TitleMdText>
                    <BodyMd>Run controlled testing with intended users, gather feedback, and refine reliability.</BodyMd>
                  </Stack>
                  <LabelMd $color={theme.colors.tertiary}>Validation</LabelMd>
                </SurfaceCard>
              </FourColGrid>
            </Stack>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 06</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 6:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>06 · Business Model</MonoLabel>
              <MonoLabel>Sustainability</MonoLabel>
            </SlideHeader>

            <SlideGrid12>
              <ColSpan $span={6}>
                <HeadlineLg>Pay-per-use accessibility without heavy subscriptions</HeadlineLg>
                <BodyLg>
                  Users pay according to actual tool usage rather than committing to large recurring fees—lowering adoption friction for microbusinesses and individuals.
                </BodyLg>
                <SurfaceCard $gap="4px">
                  <TitleMdText>Controlled free-access tier</TitleMdText>
                  <BodyMd>
                    A limited free option is planned for user acquisition, paired with strict usage caps and cost controls to keep AI compute sustainable.
                  </BodyMd>
                </SurfaceCard>
              </ColSpan>

              <ColSpan $span={6}>
                <LabelUpper>Potential Future Revenue Streams</LabelUpper>
                <DividedList $outerBorders>
                  <DividedListItem $align="center" $justify="space-between">
                    <BodyMd $color={theme.colors.onSurface}>Pay-per-use access to individual tools</BodyMd>
                    <MonoLabel>Core</MonoLabel>
                  </DividedListItem>
                  <DividedListItem $align="center" $justify="space-between">
                    <BodyMd $color={theme.colors.onSurface}>Paid usage of advanced AI capabilities</BodyMd>
                    <MonoLabel>Tiered</MonoLabel>
                  </DividedListItem>
                  <DividedListItem $align="center" $justify="space-between">
                    <BodyMd $color={theme.colors.onSurface}>Business-oriented usage packages</BodyMd>
                    <MonoLabel>SME</MonoLabel>
                  </DividedListItem>
                  <DividedListItem $align="center" $justify="space-between">
                    <BodyMd $color={theme.colors.onSurface}>Workflow and automation capabilities</BodyMd>
                    <MonoLabel>Expansion</MonoLabel>
                  </DividedListItem>
                </DividedList>
                <BodyMd>
                  Pricing, limits, and unit economics will be established through cost assessment and early testing. No revenue figures are claimed at this stage.
                </BodyMd>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 07</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 7:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>07 · Funding Request &amp; Use of Funds</MonoLabel>
              <MonoLabel>Total: US$10,000</MonoLabel>
            </SlideHeader>

            <SlideGrid12>
              <ColSpan $span={5}>
                <HeadlineLg>US$10,000 to move from concept to functional MVP</HeadlineLg>
                <BodyMd>
                  Flexible, non-debt support—via grants, development sponsorship, philanthropic backing, corporate innovation will fund the core platform and initial usable tools.
                </BodyMd>
                <SurfaceCard $pad="16px" $gap="4px">
                  <LabelMd $color={theme.colors.onSurface}>Planning Note</LabelMd>
                  <BodyMd>
                    Figures represent preliminary planning estimates, not supplier quotations or final expenditure commitments.
                  </BodyMd>
                </SurfaceCard>
              </ColSpan>

              <ColSpan $span={7}>
                <TableWrapper>
                  <StyledTable>
                    <thead>
                      <tr>
                        <Th>Development area</Th>
                        <Th $align="right">Share</Th>
                        <Th $align="right">Allocation</Th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <Td>Core platform development</Td>
                        <Td $mono $size="12px" $color={theme.colors.onSurfaceVariant} $align="right">40%</Td>
                        <Td $mono $align="right">$4,000</Td>
                      </tr>
                      <tr>
                        <Td>AI tools and integrations</Td>
                        <Td $mono $size="12px" $color={theme.colors.onSurfaceVariant} $align="right">20%</Td>
                        <Td $mono $align="right">$2,000</Td>
                      </tr>
                      <tr>
                        <Td>Workflow engine development</Td>
                        <Td $mono $size="12px" $color={theme.colors.onSurfaceVariant} $align="right">15%</Td>
                        <Td $mono $align="right">$1,500</Td>
                      </tr>
                      <tr>
                        <Td>Infrastructure, testing &amp; deployment prep</Td>
                        <Td $mono $size="12px" $color={theme.colors.onSurfaceVariant} $align="right">10%</Td>
                        <Td $mono $align="right">$1,000</Td>
                      </tr>
                      <tr>
                        <Td>Pilot preparation and user testing</Td>
                        <Td $mono $size="12px" $color={theme.colors.onSurfaceVariant} $align="right">5%</Td>
                        <Td $mono $align="right">$500</Td>
                      </tr>
                      <tr>
                        <Td>Contingency</Td>
                        <Td $mono $size="12px" $color={theme.colors.onSurfaceVariant} $align="right">10%</Td>
                        <Td $mono $align="right">$1,000</Td>
                      </tr>
                    </tbody>
                    <tfoot>
                      <tr>
                        <Td $size="16px" $weight={500}>Total MVP Support</Td>
                        <Td $mono $size="12px" $align="right">100%</Td>
                        <Td $mono $size="16px" $weight={500} $align="right">$10,000</Td>
                      </tr>
                    </tfoot>
                  </StyledTable>
                </TableWrapper>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 08</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 8:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>08 · Expected Development Outcomes</MonoLabel>
              <MonoLabel>Deliverables</MonoLabel>
            </SlideHeader>

            <SlideGrid12>
              <ColSpan $span={5}>
                <HeadlineLg>Tangible milestones unlocked by initial support</HeadlineLg>
                <BodyMd>
                  These proposed outcomes establish a testable early product and a validated roadmap for subsequent releases. Final scope will adapt to technical scoping and testing results.
                </BodyMd>
              </ColSpan>

              <ColSpan $span={7}>
                <DividedList $outerBorders>
                  <DividedListItem>
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} $mt="2px" aria-hidden="true">check_circle</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Establish a functional technical foundation for the Flowtru platform.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} $mt="2px" aria-hidden="true">check_circle</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Develop an accessible interface for individual tools and the central AI assistant.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} $mt="2px" aria-hidden="true">check_circle</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Build and integrate an initial selection of practical AI-powered tools.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} $mt="2px" aria-hidden="true">check_circle</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Establish the technical foundation for connecting tools into workflows.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} $mt="2px" aria-hidden="true">check_circle</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Prepare an early version for controlled user testing and feedback collection.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <IconGlyph $size="20px" $color={theme.colors.tertiary} $mt="2px" aria-hidden="true">check_circle</IconGlyph>
                    <BodyMd $color={theme.colors.onSurface}>Establish a clearer, evidence-based roadmap for subsequent releases.</BodyMd>
                  </DividedListItem>
                </DividedList>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 09</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 9:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>09 · Founder & Execution Structure</MonoLabel>
              <MonoLabel>Governance</MonoLabel>
            </SlideHeader>

            <SlideGrid12 $align="center">
              <ColSpan $span={7}>
                <HeadlineLg>Built & Led by Enesi Adams (Solo Developer)</HeadlineLg>
                <BodyLg>
                 Flowtru is an independent product initiative conceived, designed, and built by Enesi Adams as a solo developer—operating leanly without the overhead of a multi-layered corporate structure at the pre-MVP stage.
                </BodyLg>
                <BodyMd>
                  Keeping development under a lean, founder-led model ensures direct technical accountability, rapid iteration, and maximum capital efficiency—allowing every dollar raised to go straight into building and testing the product.
                </BodyMd>
              </ColSpan>

              <ColSpan $span={5}>
                <SurfaceCard $gap="16px">
                  <Stack $gap="4px">
                    <LabelUpper>Founder & Lead Developer</LabelUpper>
                    <TitleMdText> Enesi Adams </TitleMdText>
                  </Stack>
                  <Stack $gap="4px" style={{ borderTop: `1px solid ${theme.colors.outlineVariant}`, paddingTop: '12px' }}>
                    <LabelUpper>Development Model</LabelUpper>
                    <BodyMd $color={theme.colors.onSurface}> Solo Developer (Founder-Led) </BodyMd>
                  </Stack>
                  <Stack $gap="4px" style={{ borderTop: `1px solid ${theme.colors.outlineVariant}`, paddingTop: '12px' }}>
                    <LabelUpper>Structure</LabelUpper>
                    <BodyMd $color={theme.colors.onSurface}>Pre-MVP Product Initiative</BodyMd>
                  </Stack>
                </SurfaceCard>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 10</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 10:
        return (
          <SlideArticle>
            <SlideHeader>
              <MonoLabel $upper>10 · Why Support & Ways to Contribute</MonoLabel>
              <MonoLabel>Fundraising & Grants</MonoLabel>
            </SlideHeader>

            <TwoColGrid>
              <Stack $gap="16px">
                <HeadlineMd>Why support Flowtru?</HeadlineMd>
                <DividedList $outerBorders>
                  <DividedListItem>
                    <BodyMd $color={theme.colors.onSurface}>Makes practical AI capabilities easier to access.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <BodyMd $color={theme.colors.onSurface}>Reduces time spent on repetitive digital admin.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <BodyMd $color={theme.colors.onSurface}>Supports everyday productivity for small business operators.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <BodyMd $color={theme.colors.onSurface}>Lowers the barrier for non-technical users to adopt automation.</BodyMd>
                  </DividedListItem>
                  <DividedListItem>
                    <BodyMd $color={theme.colors.onSurface}>Establishes an early foundation for real-world pilot testing.</BodyMd>
                  </DividedListItem>
                </DividedList>
              </Stack>

              <Stack $gap="16px">
                <HeadlineMd>Ways to support</HeadlineMd>
                <PartnerCardsGrid>
                  <SurfaceCard $pad="16px" $gap="4px">
                    <TitleMdText>Grants & direct funding</TitleMdText>
                    <BodyMd>Flexible non-debt funding toward initial MVP development.</BodyMd>
                  </SurfaceCard>
                  <SurfaceCard $pad="16px" $gap="4px">
                    <TitleMdText>Component sponsorship</TitleMdText>
                    <BodyMd>Sponsor specific tools or core modules.</BodyMd>
                  </SurfaceCard>
                  <SurfaceCard $pad="16px" $gap="4px">
                    <TitleMdText>Infrastructure & AI credits</TitleMdText>
                    <BodyMd>Cloud hosting, API, or compute credits to offset build costs.</BodyMd>
                  </SurfaceCard>
                  <SurfaceCard $pad="16px" $gap="4px">
                    <TitleMdText>Pilot testing & feedback</TitleMdText>
                    <BodyMd>Early user testing environments and practical product feedback.</BodyMd>
                  </SurfaceCard>
                </PartnerCardsGrid>
              </Stack>
            </TwoColGrid>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 11</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      case 11:
        return (
          <SlideArticle $variant="closing" $gap="32px">
            <SlideHeader>
              <MonoLabel $upper>11 · Closing &amp; Project Contact</MonoLabel>
              <MonoLabel>Next Steps</MonoLabel>
            </SlideHeader>

            <SlideGrid12 $align="center">
              <ColSpan $span={7}>
                <DisplayMdHeading>Moving Flowtru from concept to a usable early product</DisplayMdHeading>
                <BodyLg>
                  Building a dependable platform requires structured development, testing, feedback, and early resources. Enesi Adams welcomes grant providers, sponsors, and early-stage backers ready to help establish the first functional version.
                </BodyLg>
                <BodyMd>
                  Preliminary product designs, a development roadmap, and a detailed budget breakdown are available during funding discussions.
                </BodyMd>
              </ColSpan>

              <ColSpan $span={5}>
                <ContactGlowCard $bg={theme.colors.surface} $bordered $gap="12px">
                  <LabelUpper $color={theme.colors.primary}>Project Contact</LabelUpper>
                  <ContactList>
                    <ContactRow>
                      <BodyMd>Project</BodyMd>
                      <BodyMd $color={theme.colors.onSurface}>Flowtru</BodyMd>
                    </ContactRow>
                    <ContactRow>
                      <BodyMd>Founder &amp; Developer</BodyMd>
                      <BodyMd $color={theme.colors.onSurface} style={{ textAlign: 'right' }}>
                        Enesi Adams
                      </BodyMd>
                    </ContactRow>
                    <ContactRow>
                      <BodyMd>Funding Request</BodyMd>
                      <MonoMd>US$10,000 (Flexible non-debt support)</MonoMd>
                    </ContactRow>
                    <ContactRow>
                      <BodyMd>Email</BodyMd>
                      <ContactLink href="mailto:enesiadams11@gmail.com">
                        <span>enesiadams11@gmail.com</span>
                        <ContactLinkIcon aria-hidden="true">mail</ContactLinkIcon>
                      </ContactLink>
                    </ContactRow>
                    <ContactRow>
                      <BodyMd>GitHub</BodyMd>
                      <ContactLink
                        href="https://github.com/Enesi-Adams"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>https://github.com/Enesi-Adams</span>
                        <ContactLinkIcon aria-hidden="true">open_in_new</ContactLinkIcon>
                      </ContactLink>
                    </ContactRow>
                    <ContactRow>
                      <BodyMd>LinkedIn</BodyMd>
                      <ContactLink
                        href="https://www.linkedin.com/in/enesiadams"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>www.linkedin.com/in/enesiadams</span>
                        <ContactLinkIcon aria-hidden="true">open_in_new</ContactLinkIcon>
                      </ContactLink>
                    </ContactRow>
                    <ContactRow>
                      <BodyMd>X</BodyMd>
                      <ContactLink
                        $mono
                        href="https://x.com/adams_enesi"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>@adams_enesi</span>
                        <ContactLinkIcon aria-hidden="true">open_in_new</ContactLinkIcon>
                      </ContactLink>
                    </ContactRow>
                  </ContactList>

                  <ContactCardActions>
                    <KofiDonateButton
                      href="https://ko-fi.com/enesiadams"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IconGlyph $size="18px" aria-hidden="true">favorite</IconGlyph>
                      <span>Support Flowtru V1 on Ko-fi</span>
                      <IconGlyph $size="16px" aria-hidden="true">open_in_new</IconGlyph>
                    </KofiDonateButton>
                  </ContactCardActions>
                </ContactGlowCard>
              </ColSpan>
            </SlideGrid12>

            <SlideFooter>
              <LabelMd>Flowtru Pitch Deck</LabelMd>
              <MonoLabel>Slide 12</MonoLabel>
            </SlideFooter>
          </SlideArticle>
        );

      default:
        return null;
    }
  };

  return (
    <PageShell>
      {/* Top Presenter Bar */}
      <TopBar>
        <BrandGroup>
          <BrandTitle>Flowtru</BrandTitle>
          <BrandDivider>/</BrandDivider>
          <BrandSubtitle>Funding &amp; Strategic Support Deck</BrandSubtitle>
        </BrandGroup>

        <HeaderControls>
          <SlideCounter>{`${currentMeta.num} / 12`}</SlideCounter>

          <SecondaryButton type="button" onClick={() => setOverviewOpen(true)}>
            <IconGlyph $size="18px" aria-hidden="true">grid_view</IconGlyph>
            <span>All slides</span>
          </SecondaryButton>

          <IconButtonGroup>
            <IconButton
              type="button"
              aria-label="Previous slide"
              onClick={prevSlide}
              disabled={currentSlide === 0}
            >
              <IconGlyph $size="18px" aria-hidden="true">arrow_back</IconGlyph>
            </IconButton>
            <IconButton
              type="button"
              $primary
              aria-label="Next slide"
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
            >
              <IconGlyph $size="18px" aria-hidden="true">arrow_forward</IconGlyph>
            </IconButton>
          </IconButtonGroup>
        </HeaderControls>
      </TopBar>

      {/* Asymmetric Split-Pane Presenter Workspace */}
      <Workspace>
        <Sidebar>
          <OutlinePanel>
            <OutlineHeader>
              <LabelUpper>Deck outline</LabelUpper>
              <MonoLabel>US$10,000 Ask</MonoLabel>
            </OutlineHeader>
            <nav aria-label="Slide outline">
              <OutlineList role="menu">
                {SLIDES_META.map((meta, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <OutlineListItem key={meta.num} role="none">
                      <OutlineButton
                        type="button"
                        role="menuitem"
                        aria-current={isActive ? 'true' : 'false'}
                        $active={isActive}
                        onClick={() => goToSlide(idx)}
                      >
                        <OutlineButtonText>{`${meta.num}. ${meta.title}`}</OutlineButtonText>
                        <OutlineButtonNum>{meta.num}</OutlineButtonNum>
                      </OutlineButton>
                    </OutlineListItem>
                  );
                })}
              </OutlineList>
            </nav>
          </OutlinePanel>

          <ControlsCard>
            <LabelMd $color={theme.colors.onSurface}>controls</LabelMd>
            <BodyMd>Use arrow keys to step through slides, or press G to open the full deck grid.</BodyMd>
          </ControlsCard>
        </Sidebar>

        <StageColumn>
          <SlideStage>{renderSlide()}</SlideStage>

          <TakeawayStrip>
            <Stack $gap="4px">
              <LabelUpper>Key Takeaway</LabelUpper>
              <BodyMd $color={theme.colors.onSurface}>{currentMeta.takeaway}</BodyMd>
            </Stack>
            <TakeawayActions>
              <SecondaryButton
                type="button"
                $padY="6px"
                $hoverBg={theme.colors.surfaceContainer}
                onClick={prevSlide}
              >
                Previous
              </SecondaryButton>
              <PrimaryButton type="button" onClick={nextSlide}>
                Next slide
              </PrimaryButton>
            </TakeawayActions>
          </TakeawayStrip>
        </StageColumn>
      </Workspace>

      {/* All Slides Grid Overview Modal */}
      {overviewOpen && (
        <ModalOverlay role="dialog" aria-modal="true" aria-labelledby="overview-title">
          <ModalInner>
            <ModalHeader>
              <Stack $gap="4px">
                <HeadlineLg id="overview-title">All slides</HeadlineLg>
                <BodyMd>Select any slide to jump directly to that section of the brief.</BodyMd>
              </Stack>
              <SecondaryButton
                type="button"
                $padY="8px"
                aria-label="Close slide overview"
                onClick={() => setOverviewOpen(false)}
              >
                <IconGlyph $size="18px" aria-hidden="true">close</IconGlyph>
                <span>Close</span>
              </SecondaryButton>
            </ModalHeader>

            <OverviewGrid>
              {SLIDES_META.map((meta, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <OverviewCard
                    key={meta.num}
                    role="button"
                    tabIndex={0}
                    $active={isActive}
                    onClick={() => {
                      goToSlide(idx);
                      setOverviewOpen(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        goToSlide(idx);
                        setOverviewOpen(false);
                      }
                    }}
                  >
                    <OverviewCardHeader>
                      <MonoLabel>{`${meta.num} / 12`}</MonoLabel>
                      {isActive && <LabelMd $color={theme.colors.primary}>Active</LabelMd>}
                    </OverviewCardHeader>
                    <TitleMdText as="h3">{meta.title}</TitleMdText>
                    <BodyMd>{meta.summary}</BodyMd>
                  </OverviewCard>
                );
              })}
            </OverviewGrid>
          </ModalInner>
        </ModalOverlay>
      )}
    </PageShell>
  );
}