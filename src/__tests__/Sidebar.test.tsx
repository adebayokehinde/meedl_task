import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sidebar from "@/components/Sidebar";


jest.mock("next/image", () => (props: any) => {
  const { priority, ...rest } = props;
  return <img {...rest} />;
});


jest.mock("next/link", () => ({ children, href }: any) => (
  <a href={href}>{children}</a>
));


jest.mock("next/navigation", () => ({ usePathname: () => "/overview" }));

describe("Sidebar navigation", () => {
  test("Program button has correct href", async () => {
    render(<Sidebar />);
    
    const programLink = screen.getByText("Program").closest("a");

    
    expect(programLink).toHaveAttribute("href", "/program");

    
    const user = userEvent.setup();
    await user.click(programLink!);

  
    expect(programLink).toHaveAttribute("href", "/program");
  });
});