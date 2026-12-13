import figma from "@figma/code-connect";
import { Dropdown } from "./Dropdown";

figma.connect(
  Dropdown,
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=233-1865&m=dev",
  {
    props: {
      label: figma.boolean("Label", { true: "Label", false: undefined }),
      hasIcon: figma.boolean("Icon"),
      // State=Default / Hover / Focus 는 CSS 의사 상태라 prop 으로 옮기지 않는다.
      isLoading: figma.enum("State", { Loading: true }),
    },
    example: ({ label, hasIcon, isLoading }) => (
      <Dropdown
        label={label}
        hasIcon={hasIcon}
        isLoading={isLoading}
        placeholder="Placeholder text"
        items={[
          { value: "figma", label: "Figma" },
          { value: "tokens", label: "Design tokens" },
        ]}
      />
    ),
  },
);

// 233:1943 "Menu / Open" — 같은 부품의 열린 목록이다(계획 Q-09). 행 아이콘은 필드의 hasIcon 을 따르고,
// 체크는 이미 고른 값에서 나온다.
figma.connect(
  Dropdown,
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=233-1943&m=dev",
  {
    example: () => (
      <Dropdown
        hasIcon
        placeholder="Placeholder text"
        defaultValue="card"
        items={[
          { value: "card", label: "Placeholder text" },
          { value: "paypal", label: "Placeholder text" },
          { value: "applepay", label: "Placeholder text" },
        ]}
      />
    ),
  },
);
