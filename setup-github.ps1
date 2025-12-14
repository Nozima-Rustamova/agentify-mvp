# GitHub Repository Setup Script
# This script helps you create and push to a new private GitHub repository

Write-Host "Agentify MVP - GitHub Repository Setup" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if git is configured
$gitUser = git config user.name
$gitEmail = git config user.email

if (-not $gitUser -or -not $gitEmail) {
    Write-Host "WARNING: Git is not configured. Please set your git user:" -ForegroundColor Yellow
    Write-Host "   git config --global user.name 'Your Name'" -ForegroundColor Gray
    Write-Host "   git config --global user.email 'your@email.com'" -ForegroundColor Gray
    exit 1
}

Write-Host "Git configured as: $gitUser - $gitEmail" -ForegroundColor Green
Write-Host ""

# Check GitHub token
$githubToken = $env:GITHUB_TOKEN
if (-not $githubToken) {
    Write-Host "ERROR: GITHUB_TOKEN environment variable not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please create a GitHub Personal Access Token:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://github.com/settings/tokens/new" -ForegroundColor Gray
    Write-Host "2. Select scopes: repo, workflow" -ForegroundColor Gray
    Write-Host "3. Set the token: `$env:GITHUB_TOKEN='your_token_here'" -ForegroundColor Gray
    Write-Host ""
    
    # Offer manual option
    Write-Host "Or create the repository manually:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://github.com/new" -ForegroundColor Gray
    Write-Host "2. Repository name: agentify-mvp" -ForegroundColor Gray
    Write-Host "3. Make it PRIVATE" -ForegroundColor Gray
    Write-Host "4. Don't initialize with README" -ForegroundColor Gray
    Write-Host "5. Run these commands:" -ForegroundColor Gray
    Write-Host "   git remote add origin https://github.com/Nozima-Rustamova/agentify-mvp.git" -ForegroundColor Cyan
    Write-Host "   git branch -M main" -ForegroundColor Cyan
    Write-Host "   git push -u origin main" -ForegroundColor Cyan
    Write-Host ""
    exit 1
}

Write-Host "GitHub token found" -ForegroundColor Green
Write-Host ""

# Create repository using GitHub API
Write-Host "Creating private repository agentify-mvp..." -ForegroundColor Cyan

$headers = @{
    "Authorization" = "Bearer $githubToken"
    "Accept" = "application/vnd.github+json"
    "X-GitHub-Api-Version" = "2022-11-28"
}

$body = @{
    "name" = "agentify-mvp"
    "description" = "Agentify MVP - AI Agent Marketplace with Stripe and Dify integration"
    "private" = $true
    "auto_init" = $false
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" `
        -Method Post `
        -Headers $headers `
        -Body $body `
        -ContentType "application/json"
    
    $repoUrl = $response.html_url
    $cloneUrl = $response.clone_url
    
    Write-Host "Repository created successfully!" -ForegroundColor Green
    Write-Host "URL: $repoUrl" -ForegroundColor Gray
    Write-Host ""
    
    # Add remote and push
    Write-Host "Adding remote and pushing code..." -ForegroundColor Cyan
    
    git remote add origin $cloneUrl
    git branch -M main
    git push -u origin main
    
    Write-Host ""
    Write-Host "Success! Your repository is ready:" -ForegroundColor Green
    Write-Host "$repoUrl" -ForegroundColor Cyan
    Write-Host ""
    
} catch {
    $statusCode = $_.Exception.Response.StatusCode.value__
    
    if ($statusCode -eq 422) {
        Write-Host "WARNING: Repository already exists!" -ForegroundColor Yellow
        Write-Host "Attempting to add remote and push..." -ForegroundColor Gray
        Write-Host ""
        
        $repoUrl = "https://github.com/Nozima-Rustamova/agentify-mvp"
        
        try {
            git remote add origin "$repoUrl.git"
            git branch -M main
            git push -u origin main
            
            Write-Host "Pushed to existing repository:" -ForegroundColor Green
            Write-Host "$repoUrl" -ForegroundColor Cyan
            Write-Host ""
        } catch {
            Write-Host "ERROR: Failed to push. Try manually:" -ForegroundColor Red
            Write-Host "   git remote add origin $repoUrl.git" -ForegroundColor Gray
            Write-Host "   git push -u origin main" -ForegroundColor Gray
            Write-Host ""
        }
    } else {
        Write-Host "ERROR: Failed to create repository!" -ForegroundColor Red
        Write-Host "Error: $_" -ForegroundColor Red
        Write-Host ""
        Write-Host "Please create manually at: https://github.com/new" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "Setup complete!" -ForegroundColor Green
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Copy .env.example to .env and fill in your keys" -ForegroundColor Gray
Write-Host "2. Run: pnpm install" -ForegroundColor Gray
Write-Host "3. Run: pnpm dev" -ForegroundColor Gray
Write-Host "4. Visit: http://localhost:3000" -ForegroundColor Gray
Write-Host ""
