import type { Scenario, Team } from '../types';
import { beginnerScenarios } from './scenarios/beginnerScenarios';
import { rookieScenarios } from './scenarios/rookieScenarios';
import { skilledScenarios } from './scenarios/skilledScenarios';
import { proScenarios } from './scenarios/proScenarios';
import { expertScenarios } from './scenarios/expertScenarios';
import { realityChangerScenarios } from './scenarios/realityChangerScenarios';
import { tutorialScenario, tutorialScenarioId } from './scenarios/tutorialScenario';

export { tutorialScenario, tutorialScenarioId };

// 16 skenario kampanye utama di 6 tingkat kesulitan
export const scenarios: Scenario[] = [
  ...beginnerScenarios,
  ...rookieScenarios,
  ...skilledScenarios,
  ...proScenarios,
  ...expertScenarios,
  ...realityChangerScenarios,
];

// Termasuk tutorialScenario agar dapat dipilih dan dijalankan oleh store & resolver
export const scenariosMap: Record<string, Scenario> = Object.fromEntries(
  [tutorialScenario, ...scenarios].map(scenario => [scenario.id, scenario]),
);

export function buildTeamsMap(scenario: Scenario): Record<string, Team> {
  const result: Record<string, Team> = {};
  for (const group of scenario.groups) {
    for (const team of group.teams) {
      result[team.id] = team;
    }
  }
  return result;
}
