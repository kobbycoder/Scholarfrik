import Container from "../shared/Container";

const HomePage = () => {
  return (
    <div className="flex min-h-[60vh]">
      {/* background */}
      <div className="absolute inset-0 bg-[url('/images/pattern.jpeg')] bg-repeat bg-cover opacity-60"></div>

      {/* content */}
      <Container>
        <div className="mt-8">
          <div className="relative z-20 text-white">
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
