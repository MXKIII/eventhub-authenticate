import {CssBaseline, Toolbar, Container, Typography, Box} from '@mui/material';
import { Register } from '../../user/components/register';
import { Login } from '../../user/components/login';
import { useAuth } from '../../user/hooks/useAuth';
import { Profile } from '../../user/components/profile';

export const  Layout: React.FC <({ children: React.ReactNode })> = ({ children }) => {
    const { isAuthenticated } = useAuth();

    return (
        <>
            <CssBaseline />
            <Toolbar sx={{borderBottom:1, borderColor: "divider"}}>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    Bienvenue sur EventHub
                </Typography>
            </Toolbar>
            <Container>
                    {!isAuthenticated ? (
                        <>
                            <Register/>
                            <Login/>
                        </>
                    ) : (
                        <Profile/>
                    )}
                    {children}
            </Container>
        </>
    );
};