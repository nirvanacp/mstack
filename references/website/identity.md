# Identity

Track the context, account epoch, document generation and verified owner separately. On navigation invalidate both accepted and pending proof. Hide private fields immediately, advance the generation and wait for the intended document before reading identity.

Apply proof only if generation and document still match. Recheck the owner and epoch before every delayed result. Treat a matching cookie or an earlier successful check as insufficient. Test an old proof resolving after replacement with the same account name.
