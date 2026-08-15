import { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

export default function Container({ children }: ContainerProps) {
  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-5 lg:px-6 xl:px-8">
      {children}
    </div>
  );
}