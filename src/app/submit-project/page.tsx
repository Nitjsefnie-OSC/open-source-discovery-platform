import type { Metadata } from "next";
import Link from "next/link";
import { SubmitProjectForm } from "@/components/SubmitProjectForm";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";

const description =
  "Submit a small open source project to find contributors. See what the form asks for, how projects are reviewed and what happens after you submit.";

export const metadata: Metadata = {
  description,
  alternates: { canonical: "/submit-project", ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: "/submit-project",
    description,
  },
};

export default function SubmitProject() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Submit Project</h1>
        <p className="italic">
          Submissions aren&apos;t open yet. You can look at the form now to see
          what it asks for.
        </p>
      </div>
      <SubmitProjectForm />
      <p className="mt-4 italic">
        Each submission will be reviewed before it&apos;s listed, which usually
        takes about a week. If your project hasn&apos;t appeared by then, it
        probably wasn&apos;t accepted this time. Please check{" "}
        <Link href="/guidelines" className="link">
          what can be listed
        </Link>{" "}
        before you submit.
      </p>
      <p className="mt-4 italic">
        Thank you for contributing to the open source community!
      </p>
    </div>
  );
}
