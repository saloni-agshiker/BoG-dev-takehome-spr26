# Checklist

<!-- Make sure you fill out this checklist with what you've done before submitting! -->

- [x] Read the README [please please please]
- [x] Something cool!
- [x] Back-end
  - [x] Minimum Requirements
    - [x] Setup MongoDB database
    - [x] Setup item requests collection
    - [x] `PUT /api/request`
    - [x] `GET /api/request?page=_`
  - [x] Main Requirements
    - [x] `GET /api/request?status=pending`
    - [x] `PATCH /api/request`
  - [ ] Above and Beyond
    - [ ] Batch edits
    - [ ] Batch deletes
- [ ] Front-end
  - [ ] Minimum Requirements
    - [ ] Dropdown component
    - [ ] Table component
    - [ ] Base page [table with data]
    - [ ] Table dropdown interactivity
  - [ ] Main Requirements
    - [ ] Pagination
    - [ ] Tabs
  - [ ] Above and Beyond
    - [ ] Batch edits
    - [ ] Batch deletes

# Notes

<!-- Notes go here -->

Hi! I am applying for the back-end developer role so I completed the Minimum and Main requirements for back-end. If I had additional time, I would have definitely completed the additional requirements.
Just a couple of notes as you go through my code:

- For the cool section, the images I used for the gallery are saved in /public/cool_slides.
- I wrote the APIs in the server folder - /server/routes/request.ts (I realized at the end they you may have wanted them written in the /app/api/route file, but hope it isn't an issue).
- I wrote some front-end code in server/request file to test out the PUT/GET/PATCH APIs and see the results.

Hope this is helpful!
