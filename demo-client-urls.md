# Client Portal Demo URLs

## Valid Client Campaign URLs

### Sarah Johnson - TechCorp (Phase 5, Healthy)
```
http://localhost:3000/client/a4f2c8d9-3b7e-4a6f-9c1d-8e5f7b2a3d4e
```
- **Position**: Senior React Developer  
- **Status**: Healthy campaign with strong progress
- **Progress**: 62% complete, Phase 5/8
- **Next Step**: Review candidate profiles

### Michael Chen - DataFlow (Phase 3, At Risk)
```
http://localhost:3000/client/b8e3f7a2-6c9d-4b8f-7a3e-9d2c5f8b1e4a
```
- **Position**: ML Engineer
- **Status**: Waiting on job description feedback
- **Progress**: 35% complete, Phase 3/8
- **Next Step**: Review updated job description

### Emma Williams - CloudScale (Phase 7, Healthy)
```
http://localhost:3000/client/c5d8e1b4-7f2a-4c6e-8b1d-3a7f9e4c2b5d
```
- **Position**: DevOps Lead
- **Status**: Excellent progress, near completion
- **Progress**: 88% complete, Phase 7/8
- **Next Step**: Final interview feedback

### David Rodriguez - FinTech (Phase 2, Critical)
```
http://localhost:3000/client/d9f4a7b2-8e5c-4d9f-6b3a-2c8e1f5a9b7d
```
- **Position**: Frontend Architect
- **Status**: Stalled campaign needing urgent attention
- **Progress**: 15% complete, Phase 2/8
- **Next Step**: Complete onboarding process

## Invalid/Fallback URLs

### Invalid Client ID (redirects to fallback)
```
http://localhost:3000/client/invalid-uuid-12345
```

### Direct Client Index (redirects to fallback)
```
http://localhost:3000/client
```

### Fallback Page (for invalid access)
```
http://localhost:3000/client/fallback
```

## Main Operator Dashboard
```
http://localhost:3000/
```

## Features Demonstrated

### 1. **Unique Secure URLs**
- Each client gets a UUID-style URL that's unguessable
- Security through obscurity for client access
- No authentication required for client portals

### 2. **Dynamic Routing**
- `/client/[id]` handles any valid client ID
- Automatic validation in middleware
- Graceful fallback for invalid URLs

### 3. **Client Portal Features**
- Campaign progress tracking (8-phase workflow)
- Real-time health status indicators
- Next steps and action items
- Recent activity feed
- Direct recruiter contact
- AI insights and recommendations

### 4. **Professional Fallback Experience**
- Request new access link functionality
- Multiple support contact options
- Clear error messaging
- Helpful troubleshooting steps

### 5. **Operator Dashboard**
- Campaign overview table
- Real-time metrics
- Team presence indicators
- Command palette (⌘K)
- AI insights and alerts

## Technical Implementation

- **Middleware validation**: Client IDs validated before page load
- **Mock data**: UUID-based client campaigns with different phases
- **Responsive design**: Mobile-first approach
- **Professional UI**: ShadCN components with Tailwind styling
- **Error handling**: Graceful redirects for invalid access