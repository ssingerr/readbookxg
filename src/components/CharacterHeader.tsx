import type { Character } from "@/lib/types";

type Props = {
  character: Character;
};

export function CharacterHeader({ character }: Props) {
  return (
    <header className="header">
      <h1>三国行迹：{character.name}篇</h1>
      <p>
        沿着袁绍一生的重要地点，重新理解他如何从名门领袖走向河北霸主，又为何在官渡之后走向衰落。
      </p>
    </header>
  );
}
