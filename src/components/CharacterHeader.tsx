import type { Character } from "@/lib/types";

type Props = {
  character: Character;
};

export function CharacterHeader({ character }: Props) {
  return (
    <header className="header">
      <h1>三国行迹：{character.name}篇</h1>
      <p>{character.summary}</p>
    </header>
  );
}
