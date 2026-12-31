"use client";

import Link from "next/link";
import { useState } from "react";
import { Field } from "@/ui/forms/Field";
import { MemberCard } from "@/ui/MemberCard";

const EXAMPLE_NAME = "Ada Lovelace";
const LONGEST_NAME = 50;

/** Lets you try out what your card is going to look like. */
export function CardMaker() {
  const [name, setName] = useState(EXAMPLE_NAME);

  return (
    <section className="band raised split">
      <div>
        <h2 className="title">Type your name. Get your card.</h2>
        <p>
          Everybody&apos;s card is drawn from their own name. Join and this
          one&apos;s yours.
        </p>
        <div className="fields">
          <Field
            name="name"
            label="Your name"
            value={name}
            maxLength={LONGEST_NAME}
            onType={setName}
          />
          <div>
            <Link className="button big" href="/join">
              Join SOCIS
            </Link>
          </div>
        </div>
      </div>
      <MemberCard name={name} isPass />
    </section>
  );
}
