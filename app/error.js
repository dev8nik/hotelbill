"use client";

export default function Error({ reset }) {
  return (
    <section className="sec wrap narrow">
      <h1 className="page-h">This page did not load</h1>
      <p className="prose">Please try again. If it still does not work, call us and we will help you by phone.</p>
      <br />
      <button className="btn btn-red" onClick={() => reset()}>Try Again</button>
    </section>
  );
}
