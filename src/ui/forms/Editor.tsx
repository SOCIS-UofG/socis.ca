"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Art } from "../Art";
import { formatDay } from "../dates";
import { type Picture } from "../picture";
import { ArtPicker } from "./ArtPicker";
import { DeleteButton } from "./DeleteButton";
import { Field, type FieldProps } from "./Field";
import { PhotoButton, type PickedPhoto } from "./PhotoButton";
import { ResultLine } from "./ResultLine";
import { type Result, useAction } from "./useAction";

export type EditorField = Omit<FieldProps, "onType" | "isLocked"> & {
  /** Sits next to the field after it. */
  isHalf?: boolean;
};

interface EditorProps {
  title: string;
  submitLabel: string;
  cancelHref: string;
  fields: EditorField[];
  /** Leave it out for things that don't have a poster. */
  picture?: Picture;
  /** Adds a checkbox that keeps it at the top. */
  isPinned?: boolean;
  onSave: (form: FormData) => Promise<Result | void>;
  onDelete?: () => Promise<Result | void>;
}

type Values = Record<string, string>;

function Preview({
  values,
  picture,
  photoUrl,
}: {
  values: Values;
  picture?: Picture;
  photoUrl?: string;
}) {
  const facts = [values.date && formatDay(values.date), values.location];
  const photo = photoUrl ?? picture?.photo;

  return (
    <div className="preview">
      <div className={picture ? "poster" : "poster flat"}>
        {picture && !photo && <Art art={picture.art} />}
        {/* A photo that isn't uploaded yet can't go through next/image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {picture && photo && <img src={photo} alt="" />}
        <div>
          {facts.some(Boolean) && (
            <p className="facts">
              {facts.filter(Boolean).map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </p>
          )}
          <h2>{values.name || "The name"}</h2>
          <p className="about">{values.description || "What it is"}</p>
        </div>
      </div>
    </div>
  );
}

/** Makes or changes an event, a club or a project, and shows how it's going to look. */
export function Editor({
  title,
  submitLabel,
  cancelHref,
  fields,
  picture,
  isPinned,
  onSave,
  onDelete,
}: EditorProps) {
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(fields.map((field) => [field.name, field.value])),
  );
  const [art, setArt] = useState(picture?.photo ? null : picture?.art);
  const [photo, setPhoto] = useState<PickedPhoto | null>(null);
  const saving = useAction(onSave);
  const deleting = useAction(onDelete ?? (async () => undefined));
  const isBusy = saving.isBusy || deleting.isBusy;

  const pickArt = (picked: number): void => {
    setArt(picked);
    setPhoto(null);
  };

  const pickPhoto = (picked: PickedPhoto): void => {
    setArt(null);
    setPhoto(picked);
  };

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    if (photo) {
      form.set("photo", photo.file);
    } else if (typeof art === "number") {
      form.set("art", String(art));
    }

    saving.run(form);
  };

  const shown =
    picture && typeof art === "number"
      ? { ...picture, art, photo: undefined }
      : picture;

  return (
    <section className="halves below-nav editor">
      <Preview values={values} picture={shown} photoUrl={photo?.url} />
      <form className="details" onSubmit={submit}>
        <h1>{title}</h1>
        <div className="fields">
          {fields.map(({ isHalf, ...field }) => (
            <div key={field.name} className={isHalf ? "half" : undefined}>
              <Field
                {...field}
                value={values[field.name]}
                onType={(value) =>
                  setValues((old) => ({ ...old, [field.name]: value }))
                }
              />
            </div>
          ))}
        </div>
        {picture && (
          <div className="field">
            <span>Poster</span>
            <ArtPicker picked={art ?? null} onPick={pickArt} />
            <PhotoButton onPick={pickPhoto}>Use a photo</PhotoButton>
          </div>
        )}
        {isPinned !== undefined && (
          <label className="check">
            <input type="checkbox" name="pinned" defaultChecked={isPinned} />
            Keep it at the top
          </label>
        )}
        <div className="row">
          <button className="button big" disabled={isBusy}>
            {saving.isBusy ? "Saving" : submitLabel}
          </button>
          <Link className="button big plain" href={cancelHref}>
            Cancel
          </Link>
          {onDelete && (
            <DeleteButton isBig isDisabled={isBusy} onDelete={deleting.run} />
          )}
        </div>
        <ResultLine
          result={saving.result.error ? saving.result : deleting.result}
        />
      </form>
    </section>
  );
}
