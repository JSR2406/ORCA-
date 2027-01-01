"""Smoke-test the installed API stack without starting schedulers or external feeds."""


def test_native_mcp_sdk_can_register_read_only_tool():
    from app.mcp.registry import READ_ONLY, ToolDefinition, ToolRegistry
    from app.mcp.server import build_mcp_server

    async def sample_echo(value: str) -> dict:
        return {"value": value}

    registry = ToolRegistry()
    registry.register(ToolDefinition(
        name="demo.echo",
        fn=sample_echo,
        title="Demo echo",
        description="Synthetic read-only dependency smoke test",
        group="test",
        safety=READ_ONLY,
    ))
    server = build_mcp_server(registry)
    assert server is not None
    assert registry.names() == ["demo.echo"]


def test_fastapi_import_and_openapi():
    from app.main import app

    # A schema-only test avoids starting the lifespan or opening any data feeds.
    schema = app.openapi()
    assert "/api/v1/health" in schema["paths"]
