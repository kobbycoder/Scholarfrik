import Container from "../shared/Container";

const HomePage = () => {
  return (
    <div className="flex min-h-[60vh]">
      {/* content */}
      <Container>
        <div className="mt-8">
          <div className=" z-20 text-white">
            <h1 className="text-4xl font-bold uppercase">Scholarfrik</h1>
            <p className="text-lg">
              The best way to find, connect and share research
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default HomePage;
