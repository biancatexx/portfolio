import type { Presentation } from "../presentation";
import { aprenderPresentation } from "./aprender";

/** Apresentações disponíveis, pelo slug do projeto. Para criar uma nova, registre aqui. */
export const presentations: Record<string, Presentation> = {
  [aprenderPresentation.slug]: aprenderPresentation,
};
