import Container from "@/components/shared/Container";

const ContactHerosection = () => {
  return (
    <div className='min-h-[40vh] bg-[url("/images/contact.jpg")] bg-repeat bg-cover'>
      <Container>
        <div className="flex flex-col items-center justify-center min-h-[40vh]">
          <h1 className="text-3xl lg:text-5xl font-semibold tracking-tight">
            Contact Us
          </h1>
          <p className="text-sm lg:text-lg tracking-tight">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Voluptates, expedita.
          </p>
        </div>
      </Container>
    </div>
  );
};

export default ContactHerosection;
