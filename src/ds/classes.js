// Class-name registry for the vendored Julius design-system stylesheet.
//
// src/styles/cba.css is the reference app's compiled stylesheet, used verbatim so
// the rebuild is pixel-identical. Its class names are CSS-Module hashes, so they
// are recorded here rather than authored. Do not rename these strings — they are
// the join between our markup and that stylesheet.
//
// ds/* names come from the shared component library; app/* names come from the
// per-page CSS Modules.

import ds from './classes.json'

export const Sidebar = ds.Sidebar
export const Table = ds.Table
export const Dropdown = ds.Dropdown
export const InputField = ds.InputField
export const Label = ds.Label
export const IconButton = ds.IconButton

export const Shell = {
  shell: '_shell_14re8_1',
  desktopSidebar: '_desktopSidebar_14re8_6',
  main: '_main_14re8_20',
  topbar: '_topbar_14re8_28',
  topbarTitle: '_topbarTitle_14re8_36',
  content: '_content_14re8_41',
}

export const Band = {
  band: '_band_4us5n_1',
  inner: '_inner_4us5n_10',
  text: '_text_4us5n_21',
  action: '_action_4us5n_25',
  back: '_back_4us5n_29',
  title: '_title_4us5n_54',
  subtitle: '_subtitle_4us5n_62',
}

export const Logo = { logo: '_logo_b2pr4_1' }

export const QJ = {
  page: '_page_6j5uc_1',
  banner: '_banner_6j5uc_26',
  bannerHead: '_bannerHead_6j5uc_32',
  bannerTitle: '_bannerTitle_6j5uc_47',
  bannerHeadLeft: '_bannerHeadLeft_6j5uc_51',
  bannerIcon: '_bannerIcon_6j5uc_57',
  bannerToggle: '_bannerToggle_6j5uc_84',
  bannerBody: '_bannerBody_6j5uc_103',
  legend: '_legend_6j5uc_112',
  legendHeading: '_legendHeading_6j5uc_130',
  legendDesc: '_legendDesc_6j5uc_139',
  tagList: '_tagList_6j5uc_146',
  unionDot: '_unionDot_6j5uc_165',
  qSwatch: '_qSwatch_6j5uc_170',
  qGood: '_qGood_6j5uc_177',
  qNear: '_qNear_6j5uc_180',
  qBelow: '_qBelow_6j5uc_183',
  legendSource: '_legendSource_6j5uc_187',
  footnote: '_footnote_6j5uc_193',
  filters: '_filters_6j5uc_200',
  search: '_search_6j5uc_206',
  filterCol: '_filterCol_6j5uc_211',
  occLink: '_occLink_6j5uc_225',
  growth: '_growth_6j5uc_236',
  stack: '_stack_6j5uc_245',
  stackMain: '_stackMain_6j5uc_251',
  stackSub: '_stackSub_6j5uc_257',
  unionCell: '_unionCell_6j5uc_263',
  unionText: '_unionText_6j5uc_269',
  dotFull: '_dotFull_6j5uc_283',
  dotHollow: '_dotHollow_6j5uc_287',
}

// Employers page. The grouped occupation/employer table comes from the reference's
// own employers CSS Module (_1pgwl_), but the page wrapper and filter row
// deliberately reuse the quality-jobs classes (_6j5uc_) so every layout override in
// app.css applies to both pages instead of being duplicated per module.
export const Emp = {
  page: QJ.page,
  filters: QJ.filters,
  filterCol: QJ.filterCol,

  toolbar: '_toolbar_1pgwl_8',
  search: '_search_1pgwl_14',
  toggle: '_toggle_1pgwl_19',
  toggleOn: '_toggleOn_1pgwl_29',
  toggleOff: '_toggleOff_1pgwl_30',
  occTable: '_occTable_1pgwl_250',
  occHeader: '_occHeader_1pgwl_257',
  occGroup: '_occGroup_1pgwl_258',
  occCell: '_occCell_1pgwl_278',
  qualCell: '_qualCell_1pgwl_279',
  occLink: '_occLink_1pgwl_285',
  empCell: '_empCell_1pgwl_302',
  empRow: '_empRow_1pgwl_307',
  empRowName: '_empRowName_1pgwl_319',
  bar: '_bar_1pgwl_323',
  barFill: '_barFill_1pgwl_330',
  barCount: '_barCount_1pgwl_336',
  empty: '_empty_1pgwl_244',

  grid: '_grid_1pgwl_152',
  card: '_card_1pgwl_158',
  tagWrap: '_tagWrap_1pgwl_168',
  cardName: '_cardName_1pgwl_172',
  postingRow: '_postingRow_1pgwl_179',
  postingNum: '_postingNum_1pgwl_186',
  postingLabel: '_postingLabel_1pgwl_193',
  divider: '_divider_1pgwl_200',
  postingFor: '_postingFor_1pgwl_206',
  chips: '_chips_1pgwl_213',
  chip: '_chip_1pgwl_213',
  more: '_more_1pgwl_238',
}

// Job detail page. `hero`/`heroCollapsed` drive the sticky collapse; `unionExpanded`
// and `unionCollapsed` are the reference's show/hide pair for a stat's long and short
// value, reused here for the Credential card.
export const Job = {
  page: '_page_9tzgw_5',
  back: '_back_9tzgw_12',
  hero: '_hero_9tzgw_28',
  heroCollapsed: '_heroCollapsed_9tzgw_62',
  heroTop: '_heroTop_9tzgw_46',
  heroText: '_heroText_9tzgw_50',
  heroImg: '_heroImg_9tzgw_65',
  heroPhoto: '_heroPhoto_9tzgw_241',
  imgPlace: '_imgPlace_9tzgw_249',
  title: '_title_9tzgw_73',
  eyebrow: '_eyebrow_9tzgw_76',
  stats: '_stats_9tzgw_85',
  stat: '_stat_9tzgw_85',
  statLbl: '_statLbl_9tzgw_96',
  statIcon: '_statIcon_9tzgw_101',
  statVal: '_statVal_9tzgw_105',
  statSub: '_salaryAnnual_9tzgw_111',
  valExpanded: '_unionExpanded_9tzgw_120',
  valCollapsed: '_unionCollapsed_9tzgw_117',
  heroNav: '_heroNav_9tzgw_285',
  navBtn: '_navBtn_9tzgw_291',
  navBtnOn: '_navBtnOn_9tzgw_307',
  layout: '_layout_9tzgw_322',
  main: '_main_9tzgw_328',
  card: '_card_9tzgw_352',
  cardTitle: '_cardTitle_9tzgw_360',
  cardHead: '_cardHead_9tzgw_367',
  body: '_body_9tzgw_377',
  muted: '_muted_9tzgw_384',
  chip: '_localChip_9tzgw_435',
  rail: '_rail_9tzgw_557',
  railCard: '_railCard_9tzgw_564',
  railHead: '_railHead_9tzgw_570',
  railTitle: '_railTitle_9tzgw_815',
  railText: '_railText_9tzgw_822',
  railBtn: '_railBtn_9tzgw_828',
}

export const cx = (...parts) => parts.filter(Boolean).join(' ')
