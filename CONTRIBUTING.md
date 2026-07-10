# Contributing to ZTimer

First off, thank you for considering contributing to ZTimer! It's people like you that make open source such a great community.

## Where do I go from here?

If you've noticed a bug or have a feature request, make one! It's generally best if you get confirmation of your bug or approval for your feature request this way before starting to code.

## Fork & create a branch

If this is something you think you can fix, then fork ZTimer and create a branch with a descriptive name.

## Implement your fix or feature

At this point, you're ready to make your changes. Feel free to ask for help; everyone is a beginner at first 😸

## Make a Pull Request

At this point, you should switch back to your master branch and make sure it's up to date with ZTimer's master branch:

```sh
git remote add upstream https://github.com/YOUR_USERNAME/ZTimer.git
git checkout master
git pull upstream master
```

Then update your feature branch from your local copy of master, and push it!

```sh
git checkout 325-add-japanese-translations
git rebase master
git push --set-upstream origin 325-add-japanese-translations
```

Finally, go to GitHub and make a Pull Request :D

## Guidelines

- Keep the code entirely in `index.html` unless a major architectural change is agreed upon in an issue.
- Maintain the visual design language.
- Ensure the project continues to run locally by just opening `index.html` without a build step.
