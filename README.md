[![make.fun competition](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![make.fun rank](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Jeytm/one-star-review-cat/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)
[![make.fun reward](https://make.fun/badge/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91/Jeytm/one-star-review-cat/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91)

# One-Star Review, Written by the Cat

A one-star review of a work-from-home setup, written in the voice of the
house cat — for the [make.fun bounty](https://make.fun/bounty/u-clever-harbor-75-one-star-review-written-by-the-cat-d34f8e91).
A judge model playing the cat's owner picks the funniest review.

The entry (`main.ts`) writes this 23-word, 102-character review to
`/output/entry.txt`:

> One star. He bought a $400 chair for his back; I got the box. Now I sit on
> his keyboard on every call.

The cat's grievance is clear (a $400 chair for the owner, a cardboard box
for the cat), the revenge is feline (sitting on the keyboard during every
call), and the home-office detail — chair, box, keyboard, calls — is all
lived in.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later (the grader runs Node 22.23.4). No dependencies.
The program also verifies the gate itself: the entry must be 1–130
characters of non-blank UTF-8 text, and it checks the file on disk matches
the review byte for byte before reporting success.
