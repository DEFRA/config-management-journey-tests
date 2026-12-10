#!/usr/bin/env bash
set -euo pipefail

# ------------------------------------------------------------
# Resolve ROOT_DIR to the grants-framework config broker and browser parent folder
# Works locally AND in GitHub Actions
# ------------------------------------------------------------
if [ -z "${ROOT_DIR:-}" ]; then
	export ROOT_DIR="$(cd "$(dirname "$0")/../../" && pwd)"
fi

# ------------------------------------------------------------
# Resolve repo paths relative to grants-framework config broker and browser parent folder
# ------------------------------------------------------------
GRANTS_CONFIG_BROKER_DIR="$ROOT_DIR/grants-config-broker"
GRANTS_CONFIG_BROWSER_DIR="$ROOT_DIR/grants-config-browser"
GRANTS_PARENT_DIR="$ROOT_DIR"

SERVICE="${1:-frontend}"
COMMAND="${2:-help}"

ensure_network() {
	if ! docker network inspect grants-framework >/dev/null 2>&1; then
		echo "[platform] Creating grants-framework network..."
		docker network create grants-framework
	fi
}

start_config_broker() {
	echo "[platform] Starting grants-framework config broker..."
	cd "$GRANTS_CONFIG_BROKER_DIR"

	if [ "${CI:-}" = "true" ]; then
		echo "[platform] Using config broker compose file: compose.override.yml detached"
		docker compose -p grants-framework up --build -d
	else
		echo "[platform] Using config broker compose file: compose.override.yml"
		docker compose -p grants-framework up --build
	fi

	return $?
}

stop_config_broker() {
	echo "[platform] Stopping grants-framework config broker..."
	cd "$GRANTS_CONFIG_BROKER_DIR"
	docker compose -p grants-framework down || true
	return $?
}

start_config_browser() {
	echo "[platform] Starting grants-framework config browser..."
	cd "$GRANTS_CONFIG_BROWSER_DIR"

	if [ "${CI:-}" = "true" ]; then
		echo "[platform] Using config browser compose file: compose.override.yml detached"
		docker compose -p grants-framework up --build -d
	else
		echo "[platform] Using config browser compose file: compose.override.yml"
		docker compose -p grants-framework up --build
	fi

	return $?
}

stop_config_browser() {
	echo "[platform] Stopping grants-framework config browser..."
	cd "$GRANTS_CONFIG_BROWSER_DIR"
	docker compose -p grants-framework down || true
	return $?
}


case "$SERVICE" in
config-broker)
	case "$COMMAND" in
	up)
		ensure_network
		start_config_broker
		;;
	down)
		stop_config_broker
		;;
	*)
		echo "Usage:"
		echo "  ./platform.sh config-broker up     # Start config broker only"
		echo "  ./platform.sh config-broker down   # Stop config broker only"
		;;
	esac
	;;
config-browser)
	case "$COMMAND" in
	up)
		ensure_network
		start_config_browser
		;;
	down)
		stop_config_browser
		;;
	*)
		echo "Usage:"
		echo "  ./platform.sh config-browser up    # Start config browser only"
		echo "  ./platform.sh config-browser down  # Stop config browser only"
		;;
	esac
	;;
*)
	echo "Usage:"
	echo "  ./platform.sh config-broker up     # Start config broker only"
	echo "  ./platform.sh config-broker down   # Stop config broker only"
	echo "  ./platform.sh config-browser up    # Start config browser only"
	echo "  ./platform.sh config-browser down  # Stop config browser only"
	;;
esac
