# Handover

For the officer or developer taking over. Go through this with the person leaving.

## Who owns what

| Thing                                | Now                                  | Should become                              |
| ------------------------------------ | ------------------------------------ | ------------------------------------------ |
| Repository                           | `m-njp/jpcs-nbo`, a personal account | A JPCS NBO organization on GitHub          |
| Hosting, domain, database, analytics | Not set up yet                       | Owned by a JPCS email, never by one person |

Rule for every new service: a JPCS-owned email owns it, at least two people can recover it, and each person joins with their own login. Nobody shares a password.

## When the team changes

1. Add the new maintainer on GitHub and give them admin access.
2. Have them follow [local setup](local-setup.md) and open one small pull request.
3. Go through `docs/plans/active/` and [decisions](../decisions.md) together.
4. Remove people who left from every service in the table above, then update the table.

## Moving the repository to an organization

1. Create the organization with the JPCS email and add a second owner.
2. In the repository: Settings, General, Transfer ownership. Issues, pull requests and history move with it, and old links redirect.
3. Everyone runs `git remote set-url origin <new address>`.
4. Update the address in [local setup](local-setup.md) and the table above.
5. Check the settings in [git and pull requests](../workflow/git-and-prs.md#github-settings).

Check the hosting plan before moving. Some free plans do not deploy private repositories owned by an organization.
