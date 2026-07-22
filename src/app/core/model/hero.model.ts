export interface IHero {
  _id: string;
  backgroundImage: string;
  title: string;
  description: string;
  badge: string;
  marqueeText: string;
}

export interface IHeroRes {
  message: string;
  hero: IHero;
}
