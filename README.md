# Lab 6.2 — Student Portal (Dynamic Routes & Query Parameters)

This project extends the Student Portal from Lab 6.1 with dynamic routes and
query parameters using React Router v6 and TypeScript.

Key pieces:

- `data.ts` defines a `Course` interface and mock `courses` array plus `getCourseById`.
- `main.tsx` configures routes with:
  - `/courses/:id` mapped to `CourseDetail` with `loader` and `errorElement`.
  - existing routes for `/`, `/courses`, `/about`, and `*` for `NotFound`.
- `CourseDetail.tsx` uses `useParams` and `useLoaderData` to read the `id` URL param
  and loaded `course` data.
- `Courses.tsx` uses `useSearchParams` to read and update the `sort` query parameter,
  toggling between `asc` and `desc` and re-ordering the course list.

The app demonstrates when to use URL params (for resource IDs like `/courses/:id`)
and when to use query params (for UI state such as sorting).

