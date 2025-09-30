import Container from "@/components/shared/Container";
import { qeustionsAndAnswers } from "@/constants";
import {
  Button,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Input,
  Textarea,
} from "@headlessui/react";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";

const ContactContent = () => {
  return (
    <div>
      {/* top section */}
      <div className="mt-5 lg:mt-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-3 lg:gap-6">
            {/* frequent questions */}
            <div>
              <div className="bg-gray-50/10 rounded-2xl shadow p-3">
                <div className="my-4 lg:my-8">
                  <h1 className="text-xl lg:text-3xl font-semibold tracking-tight text-scholarfrik-secondary">
                    Frequently Asked Questions
                  </h1>
                </div>
                {qeustionsAndAnswers.map((faq, index) => (
                  <Disclosure
                    key={index}
                    as="div"
                    className="p-6"
                    defaultOpen={false}
                  >
                    <DisclosureButton className="group flex w-full items-center justify-between">
                      <span className="text-sm/6 font-medium text-white group-data-hover:text-white/80">
                        {faq.quest}
                      </span>
                      <ChevronDownIcon className="size-5 fill-white/60 group-data-hover:fill-white/50 group-data-open:rotate-180" />
                    </DisclosureButton>
                    <DisclosurePanel className="mt-2 text-sm/5 text-white/50">
                      {faq.answer}
                    </DisclosurePanel>
                  </Disclosure>
                ))}
              </div>
            </div>

            {/* form */}
            <div>
              <div className="my-4">
                <h1 className="text-xl font-semibold text-scholarfrik-secondary">
                  Any Questions for Us?
                </h1>
              </div>
              <form action="#" className="flex flex-col space-y-4">
                {/* name */}
                <Input
                  placeholder="Enter your name"
                  className={"h-[45px] rounded pl-3 border focus:border-none"}
                />
                {/* email */}
                <Input
                  placeholder="Enter your email"
                  type="email"
                  className={"h-[45px] rounded pl-3 border focus:border-none"}
                />
                {/* header */}
                <Input
                  placeholder="Message header"
                  className={"h-[45px] rounded pl-3 border focus:border-none"}
                />
                {/* message body */}
                <Textarea
                  placeholder="Leave your message here"
                  rows={5}
                  className={"rounded pl-3 border focus:border-none"}
                />
                {/* submit button */}
                <Button
                  className={
                    "h-[45px] rounded bg-scholarfrik-secondary hover:bg-scholarfrik-secondary-dark cursor-pointer"
                  }
                >
                  Send mail
                </Button>
              </form>
            </div>
          </div>
        </Container>
      </div>

      {/* bottom section */}
      <div className="my-5 lg:my-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
            {/* image */}
            <div>
              <Image
                src={"/images/african-people.jpg"}
                alt="africans"
                width={650}
                height={400}
                className="object-cover rounded shadow"
              />
            </div>
            {/* benefits */}

            <div className="bg-gray-50/10 rounded-2xl shadow p-3">
              <div className="mb-4 lg:mb-6">
                <h1 className="text-xl lg:text-3xl font-semibold tracking-tight text-scholarfrik-secondary">
                  Benefits and What we do?
                </h1>
              </div>
              {qeustionsAndAnswers.map((faq, index) => (
                <Disclosure
                  key={index}
                  as="div"
                  className="p-6"
                  defaultOpen={false}
                >
                  <DisclosureButton className="group flex w-full items-center justify-between">
                    <span className="text-sm/6 font-medium text-white group-data-hover:text-white/80">
                      {faq.quest}
                    </span>
                    <ChevronDownIcon className="size-5 fill-white/60 group-data-hover:fill-white/50 group-data-open:rotate-180" />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-2 text-sm/5 text-white/50">
                    {faq.answer}
                  </DisclosurePanel>
                </Disclosure>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default ContactContent;
