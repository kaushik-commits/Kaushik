
export interface Quote {
  quote: string;
  author: string;
}

export interface IkigaiData {
  love: string;
  goodAt: string;
  worldNeeds: string;
  paidFor: string;
}

export interface IkigaiPath {
  title: string;
  explanation: string;
}

export interface IkigaiResult {
  summary: string;
  ikigaiPaths: IkigaiPath[];
}
