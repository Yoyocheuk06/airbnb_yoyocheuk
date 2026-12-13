import figma from "@figma/code-connect";
import { OverflowMenu } from "./OverflowMenu";

// 237:2184 "Drop down / Open" — 이 노드는 트리거 없이 열린 패널만 그린다. 트리거는 기존 three-dot
// 버튼 그대로다(계획 §5). 문구·순서·emphasis·hairline 위치는 원본과 같다.
figma.connect(
  OverflowMenu,
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=237-2184&m=dev",
  {
    example: () => (
      <OverflowMenu
        items={[
          { id: "signup", label: "Sign up", emphasis: true },
          { id: "login", label: "Log in" },
          { id: "separator", label: "", divider: true },
          { id: "host-home", label: "Host your home" },
          { id: "host-experience", label: "Host an experience" },
          { id: "help", label: "Help" },
        ]}
      />
    ),
  },
);
