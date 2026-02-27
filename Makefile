.PHONY: dev-tests 

dev-tests:
	cd angular-app && npm ci && npm test
