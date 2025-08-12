import type { Content } from "@/types/content";
import contactData from "@/data/contact";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";
import api from "@/lib/api";
import { useRef } from "react";
import type { ApiResponse } from "@/types/api";
import type { Lead } from "@/types/lead";
import { toast } from "sonner";

const Contact = ({ content }: { content: Content }) => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;

    console.log({
      name,
      phone,
      email,
    });

    try {
      const { data } = await api.post<ApiResponse<Lead>>("/lead", {
        name,
        phone,
        email,
      });

      if (data?.success) toast.success("We will contact you soon");
      else toast.error("Failed to submit the form");
    } catch (err) {
      console.log(err);
      toast.error("Failed to submit the form");
    }

    if (formRef.current) {
      formRef.current.reset();
    }
  };

  return (
    <section className="p-4 space-y-6 md:space-y-10 w-full md:max-w-3xl mx-auto">
      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold">{content?.title}</h2>
        <p>{content?.description}</p>
      </div>
      <div className="flex max-md:flex-col gap-2 justify-between">
        {contactData.items.map((item, key) => {
          return (
            <div className="border-2 flex-1 p-4 rounded-lg" key={key}>
              {item.icon}
              <h4 className="font-semibold">{item.label}</h4>
              <p className="text-sm text-slate-500">{item.description}</p>
            </div>
          );
        })}
      </div>
      <div>
        Interested in learning more? Fill out the form below To request a demo
        or inquiry about our services.
        <form
          ref={formRef}
          className="flex max-sm:flex-wrap items-end justify-between gap-2 pt-4"
          onSubmit={handleSubmit}
        >
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              placeholder="Your Name"
              className="bg-slate-100"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact_number">Contact Number</Label>
            <Input
              id="contact_number"
              type="tel"
              name="phone"
              placeholder="Your Contact Number"
              className="bg-slate-100"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              name="email"
              placeholder="Your Email Address"
              className="bg-slate-100"
              required
            />
          </div>
          <Button type="submit">Submit</Button>
        </form>
      </div>
      <div>
        <iframe
          title="Office Location"
          src={contactData.mapURI}
          allowFullScreen={false}
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg mx-auto w-full h-96"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
