cls

rmdir /s /q ".git"

git init
git branch -M main
git remote add origin https://github.com/maratona-dev/maratona-final.git

git add .gitignore
git commit -m "chore: configure Git ignore rules"

git add script.bat .env.example CODE_REVIEW.md CONTRIBUTING.md LICENSE README.md ambiente.cmd docker-compose.yml
git commit -m "chore: add project documentation and infrastructure configuration"

git add backend/
git commit -m "feat(backend): initialize Java 25 and Spring Boot 4.1.1 application"

git add frontend/
git commit -m "feat(frontend): initialize Angular 22 application"

git add newman/ .github/
git commit -m "ci: configure GitHub Actions and Newman API testing"

git add ui-ux/
git commit -m "feat(ui-ux): add design system and color palette resources"

git add pitch_deck/
git commit -m "docs: add NOVACODE pitch deck and presentation documents"

git push origin -u main --force