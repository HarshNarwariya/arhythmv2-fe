import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";

import { title, subtitle } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";

export default function IndexPage() {
  const navigate = useNavigate();

  return (
    <DefaultLayout>
      <section className="flex min-h-full flex-col items-center justify-center gap-6 px-4 py-16 text-center md:py-24">
        <div className="max-w-xl">
          <h1 className={title({ size: "lg" })}>ARHYTHM</h1>
          <p className={subtitle({ class: "mt-4" })}>
            Your music catalog — albums, artists, and songs in one place.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button variant="primary" onPress={() => navigate("/auth/login")}>
            Sign in
          </Button>
          <Button variant="tertiary" onPress={() => navigate("/auth/register")}>
            Create account
          </Button>
        </div>
      </section>
    </DefaultLayout>
  );
}