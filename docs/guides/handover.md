# Handover

For the officer or developer taking over. Go through this with the person leaving.

## Who owns what

| Thing                                | Now                                                              | Should become                              |
| ------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------ |
| Repository                           | `jpcsnational/jpcs-nbo`. The organization has one owner, `m-njp` | At least two owners                        |
| Hosting, domain, database, analytics | Not set up yet                                                   | Owned by a JPCS email, never by one person |

Rule for every new service: a JPCS-owned email owns it, at least two people can recover it, and each person joins with their own login. Nobody shares a password.

## When the team changes

1. Invite the new maintainer to the `jpcsnational` organization and add them to `web-team`. Make the lead maintainer an owner.
2. Have them follow [local setup](local-setup.md) and open one small pull request.
3. Go through `docs/plans/active/` and [decisions](../decisions.md) together.
4. Remove people who left from every service in the table above, then update the table.

## The GitHub organization

People get access through a team, not one by one. `web-team` can edit this repository. Everyone else in the organization sees nothing until a team gives them access.

| Setting                           | Value                       |
| --------------------------------- | --------------------------- |
| Access for members without a team | None                        |
| Create repositories or teams      | Owners only                 |
| GitHub Actions                    | Only actions made by GitHub |
| Unsafe package alerts and fixes   | On for this repository      |

An owner still has to do these on the website:

- [ ] Add a second owner.
- [ ] Under Settings, Member privileges: stop members from changing repository visibility, deleting or transferring repositories, and inviting outside collaborators.
- [ ] Under Settings, Authentication security: require two-factor authentication, after everyone has turned it on.

Check the hosting plan before connecting it. Some free plans do not deploy private repositories owned by an organization.
