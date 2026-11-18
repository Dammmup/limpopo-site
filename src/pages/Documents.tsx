import { Navigate, useParams, Link as RouterLink } from 'react-router-dom';
import { Box, Chip, Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import { Stagger, staggerChild, TiltCard } from '../components/fun/motion';
import { SoftCard } from '../shared/components/ui';
import { documentSections, DocSection } from '../content/site';

function DocList({ section }: { section: DocSection }) {
  return (
    <Stagger>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {section.items.map((doc, i) => (
          <motion.div key={doc.title} variants={staggerChild} whileHover={{ x: 8 }}>
            <Box
              component={doc.file ? 'a' : 'div'}
              {...(doc.file ? { href: doc.file, target: '_blank', rel: 'noopener' } : {})}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                p: 2.5,
                borderRadius: '22px',
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: '0 4px 20px rgba(31,41,55,0.05)',
                textDecoration: 'none',
                color: 'text.primary',
                cursor: doc.file ? 'pointer' : 'default',
                '&:hover .doc-icon': { transform: 'rotate(-12deg) scale(1.15)' },
              }}
            >
              <Box
                className='doc-icon'
                sx={{
                  width: 56,
                  height: 64,
                  borderRadius: '12px',
                  flexShrink: 0,
                  background: ['linear-gradient(160deg,#FF9F7D,#F78FB3)', 'linear-gradient(160deg,#5AB4AC,#8BC99C)', 'linear-gradient(160deg,#60A5FA,#B794F4)'][i % 3],
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 13,
                  transition: 'transform 0.3s cubic-bezier(.2,.9,.3,1.6)',
                  position: 'relative',
                  '&::after': { content: '""', position: 'absolute', top: 0, right: 0, borderWidth: '0 14px 14px 0', borderStyle: 'solid', borderColor: 'transparent rgba(255,255,255,0.6) transparent transparent' },
                }}
              >
                PDF
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography sx={{ fontWeight: 800, fontSize: 17, lineHeight: 1.3 }}>{doc.title}</Typography>
                {doc.text && <Typography color='text.secondary'>{doc.text}</Typography>}
              </Box>
              {doc.file ? (
                <Chip label='Открыть ↗' color='primary' sx={{ fontWeight: 800 }} />
              ) : (
                <Chip label='по запросу в администрации' variant='outlined' sx={{ fontWeight: 700, display: { xs: 'none', sm: 'flex' } }} />
              )}
            </Box>
          </motion.div>
        ))}
      </Box>
    </Stagger>
  );
}

export function DocumentsIndex() {
  return (
    <PageLayout title='Документы' emoji='📁' subtitle='Официальные документы детского сада' floaters={['📜', '✅', '📘', '🗂️']}>
      <Stagger>
        <Grid container spacing={3}>
          {documentSections.map((s) => (
            <Grid item xs={12} sm={6} key={s.slug}>
              <motion.div variants={staggerChild} style={{ height: '100%' }}>
                <TiltCard>
                  <Box component={RouterLink} to={`/documents/${s.slug}`} sx={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                    <SoftCard padding={3} sx={{ borderRadius: '26px' }}>
                      <Box sx={{ fontSize: 48 }}>{s.emoji}</Box>
                      <Typography variant='h5' sx={{ fontWeight: 800, mt: 1 }}>
                        {s.title}
                      </Typography>
                      <Typography color='text.secondary' sx={{ mt: 1 }}>
                        {s.intro}
                      </Typography>
                      <Typography color='primary' sx={{ fontWeight: 800, mt: 2 }}>
                        {s.items.length} док. →
                      </Typography>
                    </SoftCard>
                  </Box>
                </TiltCard>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Stagger>
    </PageLayout>
  );
}

export function DocumentsSection() {
  const { slug } = useParams();
  const section = documentSections.find((s) => s.slug === slug);
  if (!section) return <Navigate to='/documents' replace />;

  return (
    <PageLayout title={section.title} emoji={section.emoji} subtitle={section.intro} floaters={['📄', '🖇️', '📎', '✍️']} maxWidth='md'>
      <DocList section={section} />
    </PageLayout>
  );
}
