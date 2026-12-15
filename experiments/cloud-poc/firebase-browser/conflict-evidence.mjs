export function confirmStaleFailure(error,evidence,baseRevision){
 if(!["permission-denied","aborted"].includes(error?.code))return error;
 if(evidence?.sameIdentity!==true||evidence?.operationExists!==false||!Number.isSafeInteger(evidence?.revision)||!Number.isSafeInteger(baseRevision)||evidence.revision<=baseRevision)return error;
 const conflict=Error("CONFLICT");conflict.code=error.code;conflict.evidence="server_revision_advanced";return conflict;
}
