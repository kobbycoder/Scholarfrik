const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-[90vw] lg:w-[85vw] 2xl:w-[80vw] mx-auto p-3">
      {children}
    </div>
  );
};

export default Container;
