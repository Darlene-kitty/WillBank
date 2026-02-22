# Fix Applied: Parameter Name Resolution Error

## Issues Fixed

### 1. Missing `-parameters` Compiler Flag (ALL SERVICES)
**Error**: `Name for argument of type [java.lang.Long] not specified, and parameter name information not available via reflection`

**Affected Services**:
- client-service ✓
- dashboard-composite-service ✓
- All other microservices (preventive fix)

**Solution**: Added `-parameters` flag to parent `pom.xml` so ALL services inherit it:
```xml
<plugin>
    <groupId>org.apache.maven.plugins</groupId>
    <artifactId>maven-compiler-plugin</artifactId>
    <version>3.13.0</version>
    <configuration>
        <source>17</source>
        <target>17</target>
        <parameters>true</parameters>  <!-- THIS LINE ADDED -->
        ...
    </configuration>
</plugin>
```

This ensures Java parameter names are preserved in bytecode for Spring to use across all microservices.

### 2. Incorrect Route Handling (client-service only)
**Error**: `No static resource api/accounts/client/2`

**Solution**: Updated `client-service/SecurityConfig.java` to explicitly deny API paths that don't belong to client-service:
```java
.requestMatchers("/api/**").denyAll()  // Deny other API paths
```

This prevents the client-service from trying to handle requests meant for other services.

## Steps to Apply the Fix

### Option 1: Rebuild All Services (RECOMMENDED)
```cmd
rebuild-client-service.bat
```
This will rebuild all microservices from the parent pom.

### Option 2: Manual Rebuild
```cmd
mvn clean install -DskipTests
```

### Restart Services
After rebuilding, restart all services:
```cmd
start-all.bat
```

Or restart individually:
- Stop each service (Ctrl+C in their terminals)
- Run `start-all.bat` again

## What Changed

- **pom.xml (parent)**: Added `<parameters>true</parameters>` to compiler configuration
- **client-service/pom.xml**: Added explicit compiler plugin (redundant but harmless)
- **client-service/SecurityConfig.java**: Added explicit deny rule for non-client-service API paths

## Expected Result

✓ No more `IllegalArgumentException` about parameter names in ANY service
✓ Requests to `/api/accounts/**` will be properly rejected by client-service (returning 403)
✓ Gateway will route these requests to account-service instead
✓ All @PathVariable and @RequestParam annotations will work correctly

## Verification

After restart, test:
1. Login: `POST http://localhost:8080/api/auth/login`
2. Dashboard: `GET http://localhost:8080/api/dashboard/{clientId}`
3. Check logs - no more parameter errors
