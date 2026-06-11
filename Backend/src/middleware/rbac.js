// Role-Based Access Control.
//
// authorize(...roles)        — allow only the listed roles through.
// enforceBranchScope         — for branch-scoped roles, pin every query to
//                              the user's own branchId. ADMIN and HQ_MANAGER
//                              are branch-agnostic and bypass the pin.
const { ApiError } = require("../utils/errors");
const { ROLES, BRANCH_SCOPED_ROLES } = require("../config");

// Restrict a route to one or more roles.
function authorize(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden("Your role cannot access this resource"));
    }
    return next();
  };
}

// Resolve the branch a request must be scoped to.
// - ADMIN / HQ_MANAGER: no scope (can see all branches); req.scopeBranchId = null
// - branch-scoped roles: must have a branchId on their token; that becomes
//   the only branch they can read or write.
function enforceBranchScope(req, _res, next) {
  if (!req.user) {
    return next(ApiError.unauthorized());
  }

  const isBranchScoped = BRANCH_SCOPED_ROLES.includes(req.user.role);

  if (!isBranchScoped) {
    req.scopeBranchId = null; // ADMIN, HQ_MANAGER — unrestricted
    return next();
  }

  if (req.user.branchId == null) {
    return next(
      ApiError.forbidden("Branch-scoped user has no branch assigned")
    );
  }

  req.scopeBranchId = req.user.branchId;
  return next();
}

// Guard a resource that already carries a branchId (e.g. a fetched Order).
// Throws if a branch-scoped user attempts to touch another branch's data.
function assertSameBranch(req, resourceBranchId) {
  if (req.scopeBranchId == null) return; // ADMIN / HQ_MANAGER bypass
  if (resourceBranchId !== req.scopeBranchId) {
    throw ApiError.forbidden("Resource belongs to a different branch");
  }
}

module.exports = { authorize, enforceBranchScope, assertSameBranch, ROLES };