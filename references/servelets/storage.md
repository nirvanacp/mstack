# Storage

Append ordered migrations and check an empty database and the previous schema. Bind parameters and scope every operation by owner. Use an atomic statement or supported transaction for dependent writes. Roll back failed changes.

Check affected rows with expected revisions. A repeated create key with the same payload can return the existing result. Reject conflicting payloads. After a timeout read the revision before trying again.
