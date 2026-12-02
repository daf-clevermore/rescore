import type { Team } from '../types';

// ============================================================
// Katalog Tim Nasional Modular — 61 Negara (flag-icons ready)
// ============================================================

export const teamsCatalog: Record<string, Team> = {
  // ── AFC (11) ──────────────────────────────────────────────
  JPN: { id: 'JPN', isoCode: 'jp', name: 'Japan', fifaRank: 15, flag: '🇯🇵', confederation: 'AFC' },
  IRN: { id: 'IRN', isoCode: 'ir', name: 'Iran', fifaRank: 20, flag: '🇮🇷', confederation: 'AFC' },
  AUS: { id: 'AUS', isoCode: 'au', name: 'Australia', fifaRank: 24, flag: '🇦🇺', confederation: 'AFC' },
  KOR: { id: 'KOR', isoCode: 'kr', name: 'South Korea', fifaRank: 28, flag: '🇰🇷', confederation: 'AFC' },
  QAT: { id: 'QAT', isoCode: 'qa', name: 'Qatar', fifaRank: 50, flag: '🇶🇦', confederation: 'AFC' },
  KSA: { id: 'KSA', isoCode: 'sa', name: 'Saudi Arabia', fifaRank: 51, flag: '🇸🇦', confederation: 'AFC' },
  IRQ: { id: 'IRQ', isoCode: 'iq', name: 'Iraq', fifaRank: 63, flag: '🇮🇶', confederation: 'AFC' },
  BHR: { id: 'BHR', isoCode: 'bh', name: 'Bahrain', fifaRank: 76, flag: '🇧🇭', confederation: 'AFC' },
  CHN: { id: 'CHN', isoCode: 'cn', name: 'China', fifaRank: 92, flag: '🇨🇳', confederation: 'AFC' },
  VIE: { id: 'VIE', isoCode: 'vn', name: 'Vietnam', fifaRank: 94, flag: '🇻🇳', confederation: 'AFC' },
  IDN: { id: 'IDN', isoCode: 'id', name: 'Indonesia', fifaRank: 125, flag: '🇮🇩', confederation: 'AFC' },

  // ── UEFA (18) ─────────────────────────────────────────────
  BEL: { id: 'BEL', isoCode: 'be', name: 'Belgium', fifaRank: 2, flag: '🇧🇪', confederation: 'UEFA' },
  FRA: { id: 'FRA', isoCode: 'fr', name: 'France', fifaRank: 4, flag: '🇫🇷', confederation: 'UEFA' },
  ENG: { id: 'ENG', isoCode: 'gb-eng', name: 'England', fifaRank: 5, flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', confederation: 'UEFA' },
  ESP: { id: 'ESP', isoCode: 'es', name: 'Spain', fifaRank: 7, flag: '🇪🇸', confederation: 'UEFA' },
  NED: { id: 'NED', isoCode: 'nl', name: 'Netherlands', fifaRank: 8, flag: '🇳🇱', confederation: 'UEFA' },
  POR: { id: 'POR', isoCode: 'pt', name: 'Portugal', fifaRank: 9, flag: '🇵🇹', confederation: 'UEFA' },
  ITA: { id: 'ITA', isoCode: 'it', name: 'Italy', fifaRank: 9, flag: '🇮🇹', confederation: 'UEFA' },
  DEN: { id: 'DEN', isoCode: 'dk', name: 'Denmark', fifaRank: 10, flag: '🇩🇰', confederation: 'UEFA' },
  GER: { id: 'GER', isoCode: 'de', name: 'Germany', fifaRank: 11, flag: '🇩🇪', confederation: 'UEFA' },
  CRO: { id: 'CRO', isoCode: 'hr', name: 'Croatia', fifaRank: 12, flag: '🇭🇷', confederation: 'UEFA' },
  SUI: { id: 'SUI', isoCode: 'ch', name: 'Switzerland', fifaRank: 15, flag: '🇨🇭', confederation: 'UEFA' },
  WAL: { id: 'WAL', isoCode: 'gb-wls', name: 'Wales', fifaRank: 19, flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', confederation: 'UEFA' },
  SRB: { id: 'SRB', isoCode: 'rs', name: 'Serbia', fifaRank: 21, flag: '🇷🇸', confederation: 'UEFA' },
  ISL: { id: 'ISL', isoCode: 'is', name: 'Iceland', fifaRank: 22, flag: '🇮🇸', confederation: 'UEFA' },
  SWE: { id: 'SWE', isoCode: 'se', name: 'Sweden', fifaRank: 24, flag: '🇸🇪', confederation: 'UEFA' },
  POL: { id: 'POL', isoCode: 'pl', name: 'Poland', fifaRank: 26, flag: '🇵🇱', confederation: 'UEFA' },
  ALB: { id: 'ALB', isoCode: 'al', name: 'Albania', fifaRank: 66, flag: '🇦🇱', confederation: 'UEFA' },
  RUS: { id: 'RUS', isoCode: 'ru', name: 'Russia', fifaRank: 70, flag: '🇷🇺', confederation: 'UEFA' },

  // ── CONMEBOL (8) ──────────────────────────────────────────
  BRA: { id: 'BRA', isoCode: 'br', name: 'Brazil', fifaRank: 1, flag: '🇧🇷', confederation: 'CONMEBOL' },
  ARG: { id: 'ARG', isoCode: 'ar', name: 'Argentina', fifaRank: 3, flag: '🇦🇷', confederation: 'CONMEBOL' },
  PER: { id: 'PER', isoCode: 'pe', name: 'Peru', fifaRank: 11, flag: '🇵🇪', confederation: 'CONMEBOL' },
  URU: { id: 'URU', isoCode: 'uy', name: 'Uruguay', fifaRank: 14, flag: '🇺🇾', confederation: 'CONMEBOL' },
  COL: { id: 'COL', isoCode: 'co', name: 'Colombia', fifaRank: 16, flag: '🇨🇴', confederation: 'CONMEBOL' },
  ECU: { id: 'ECU', isoCode: 'ec', name: 'Ecuador', fifaRank: 44, flag: '🇪🇨', confederation: 'CONMEBOL' },
  VEN: { id: 'VEN', isoCode: 've', name: 'Venezuela', fifaRank: 54, flag: '🇻🇪', confederation: 'CONMEBOL' },
  BOL: { id: 'BOL', isoCode: 'bo', name: 'Bolivia', fifaRank: 84, flag: '🇧🇴', confederation: 'CONMEBOL' },

  // ── CAF (11) ──────────────────────────────────────────────
  SEN: { id: 'SEN', isoCode: 'sn', name: 'Senegal', fifaRank: 18, flag: '🇸🇳', confederation: 'CAF' },
  MAR: { id: 'MAR', isoCode: 'ma', name: 'Morocco', fifaRank: 22, flag: '🇲🇦', confederation: 'CAF' },
  TUN: { id: 'TUN', isoCode: 'tn', name: 'Tunisia', fifaRank: 30, flag: '🇹🇳', confederation: 'CAF' },
  EGY: { id: 'EGY', isoCode: 'eg', name: 'Egypt', fifaRank: 33, flag: '🇪🇬', confederation: 'CAF' },
  NGA: { id: 'NGA', isoCode: 'ng', name: 'Nigeria', fifaRank: 42, flag: '🇳🇬', confederation: 'CAF' },
  CMR: { id: 'CMR', isoCode: 'cm', name: 'Cameroon', fifaRank: 43, flag: '🇨🇲', confederation: 'CAF' },
  CIV: { id: 'CIV', isoCode: 'ci', name: 'Ivory Coast', fifaRank: 49, flag: '🇨🇮', confederation: 'CAF' },
  GHA: { id: 'GHA', isoCode: 'gh', name: 'Ghana', fifaRank: 61, flag: '🇬🇭', confederation: 'CAF' },
  CPV: { id: 'CPV', isoCode: 'cv', name: 'Cape Verde', fifaRank: 73, flag: '🇨🇻', confederation: 'CAF' },
  EQG: { id: 'EQG', isoCode: 'gq', name: 'Equatorial Guinea', fifaRank: 88, flag: '🇬🇶', confederation: 'CAF' },
  GNB: { id: 'GNB', isoCode: 'gw', name: 'Guinea-Bissau', fifaRank: 103, flag: '🇬🇼', confederation: 'CAF' },
  MOZ: { id: 'MOZ', isoCode: 'mz', name: 'Mozambique', fifaRank: 111, flag: '🇲🇿', confederation: 'CAF' },

  // ── CONCACAF (13) ─────────────────────────────────────────
  MEX: { id: 'MEX', isoCode: 'mx', name: 'Mexico', fifaRank: 13, flag: '🇲🇽', confederation: 'CONCACAF' },
  USA: { id: 'USA', isoCode: 'us', name: 'USA', fifaRank: 16, flag: '🇺🇸', confederation: 'CONCACAF' },
  CRC: { id: 'CRC', isoCode: 'cr', name: 'Costa Rica', fifaRank: 31, flag: '🇨🇷', confederation: 'CONCACAF' },
  CAN: { id: 'CAN', isoCode: 'ca', name: 'Canada', fifaRank: 41, flag: '🇨🇦', confederation: 'CONCACAF' },
  PAN: { id: 'PAN', isoCode: 'pa', name: 'Panama', fifaRank: 43, flag: '🇵🇦', confederation: 'CONCACAF' },
  JAM: { id: 'JAM', isoCode: 'jm', name: 'Jamaica', fifaRank: 53, flag: '🇯🇲', confederation: 'CONCACAF' },
  SLV: { id: 'SLV', isoCode: 'sv', name: 'El Salvador', fifaRank: 75, flag: '🇸🇻', confederation: 'CONCACAF' },
  HON: { id: 'HON', isoCode: 'hn', name: 'Honduras', fifaRank: 80, flag: '🇭🇳', confederation: 'CONCACAF' },
  HAI: { id: 'HAI', isoCode: 'ht', name: 'Haiti', fifaRank: 87, flag: '🇭🇹', confederation: 'CONCACAF' },
  MTQ: { id: 'MTQ', isoCode: 'mq', name: 'Martinique', fifaRank: 99, flag: '🇲🇶', confederation: 'CONCACAF' },
  TRI: { id: 'TRI', isoCode: 'tt', name: 'Trinidad & Tobago', fifaRank: 101, flag: '🇹🇹', confederation: 'CONCACAF' },
  GUA: { id: 'GUA', isoCode: 'gt', name: 'Guatemala', fifaRank: 116, flag: '🇬🇹', confederation: 'CONCACAF' },
  GLP: { id: 'GLP', isoCode: 'gp', name: 'Guadeloupe', fifaRank: 118, flag: '🇬🇵', confederation: 'CONCACAF' },
  SKN: { id: 'SKN', isoCode: 'kn', name: 'Saint Kitts & Nevis', fifaRank: 139, flag: '🇰🇳', confederation: 'CONCACAF' },
  CUB: { id: 'CUB', isoCode: 'cu', name: 'Cuba', fifaRank: 166, flag: '🇨🇺', confederation: 'CONCACAF' },
};

export function pickTeams(
  teamIds: string[],
  rankOverrides?: Partial<Record<string, number>>,
): Team[] {
  return teamIds.map(teamId => {
    const base = teamsCatalog[teamId];
    if (!base) {
      return {
        id: teamId,
        isoCode: teamId.slice(0, 2).toLowerCase(),
        name: teamId,
        fifaRank: 99,
        flag: '🏳️',
      };
    }
    const overrideRank = rankOverrides?.[teamId];
    return overrideRank != null ? { ...base, fifaRank: overrideRank } : { ...base };
  });
}

export function getIsoCodeForTeam(teamId: string): string {
  return teamsCatalog[teamId]?.isoCode ?? teamId.slice(0, 2).toLowerCase();
}
